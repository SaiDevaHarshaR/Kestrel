
import json
import math
import re
import sqlite3
from pathlib import Path
from collections import Counter

from google import genai
from ..core.config import settings
from langchain_text_splitters import RecursiveCharacterTextSplitter


PROJECT_ROOT = Path(__file__).resolve().parents[3]
DB_PATH = PROJECT_ROOT / "kestrel_vectors.db"
KNOWLEDGE_PATH = PROJECT_ROOT / "knowledge" / "kestrel_knowledge.md"

embedding_client = genai.Client(
    api_key=settings.gemini_api_key.get_secret_value()
)

EMBEDDING_MODEL = "gemini-embedding-001"


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS documents (
            id TEXT PRIMARY KEY,
            document TEXT NOT NULL,
            metadata TEXT NOT NULL,
            embedding TEXT NOT NULL
        )
    """)
    return conn


def generate_embeddings(texts: list[str]) -> list[list[float]]:
    response = embedding_client.models.embed_content(
        model=EMBEDDING_MODEL,
        contents=texts
    )

    if not response.embeddings:
        raise RuntimeError("Gemini returned no embeddings.")

    return [item.values for item in response.embeddings]


def split_markdown_sections(text: str):
    sections = []
    current_title = "General"
    current_content = []

    for line in text.splitlines():
        if line.startswith("#"):
            if current_content:
                sections.append((
                    current_title,
                    "\n".join(current_content).strip()
                ))

            current_title = line.lstrip("#").strip()
            current_content = [line]
        else:
            current_content.append(line)

    if current_content:
        sections.append((
            current_title,
            "\n".join(current_content).strip()
        ))

    return sections


def add_document(text: str, source: str):
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=120
    )

    chunks = []

    for section, content in split_markdown_sections(text):
        for chunk in splitter.split_text(content):
            chunks.append({
                "text": chunk,
                "section": section
            })

    if not chunks:
        return

    embeddings = generate_embeddings(
        [chunk["text"] for chunk in chunks]
    )

    if len(chunks) != len(embeddings):
        raise RuntimeError("Embedding count mismatch.")

    with get_connection() as conn:
        conn.execute(
            "DELETE FROM documents WHERE json_extract(metadata, '$.source') = ?",
            (source,)
        )

        for i, chunk in enumerate(chunks):
            metadata = {
                "source": source,
                "chunk_index": i,
                "section": chunk["section"]
            }

            conn.execute("""
                INSERT INTO documents
                (id, document, metadata, embedding)
                VALUES (?, ?, ?, ?)
            """, (
                f"{source}_{i}",
                chunk["text"],
                json.dumps(metadata),
                json.dumps(embeddings[i])
            ))


def cosine_similarity(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(x * x for x in b))

    if not norm_a or not norm_b:
        return 0.0

    return dot / (norm_a * norm_b)


def tokenize(text: str):
    return re.findall(r"[a-z0-9]+", text.lower())


def bm25_scores(query: str, documents: list[str]):
    tokenized = [tokenize(doc) for doc in documents]
    query_terms = tokenize(query)

    total_docs = len(tokenized)

    if not total_docs:
        return []

    avg_length = sum(map(len, tokenized)) / total_docs
    frequencies = [Counter(doc) for doc in tokenized]

    document_frequency = Counter()

    for terms in frequencies:
        document_frequency.update(terms.keys())

    scores = []

    for terms in frequencies:
        score = 0.0
        doc_length = len(terms)

        for term in query_terms:
            tf = terms.get(term, 0)

            if not tf:
                continue

            df = document_frequency[term]
            idf = math.log(
                1 + (total_docs - df + 0.5) / (df + 0.5)
            )

            k1 = 1.5
            b = 0.75

            denominator = tf + k1 * (
                1 - b + b * doc_length / (avg_length or 1)
            )

            score += idf * (tf * (k1 + 1)) / denominator

        scores.append(score)

    return scores


def retrieve_documents(question: str, n_results: int = 5):
    query_embedding = generate_embeddings([question])[0]

    with get_connection() as conn:
        rows = conn.execute("""
            SELECT id, document, metadata, embedding
            FROM documents
        """).fetchall()

    if not rows:
        return {
            "documents": [],
            "ids": [],
            "metadatas": [],
            "distances": []
        }

    documents = [row[1] for row in rows]

    semantic_scores = [
        cosine_similarity(
            query_embedding,
            json.loads(row[3])
        )
        for row in rows
    ]

    keyword_scores = bm25_scores(question, documents)

    semantic_ranking = sorted(
        range(len(rows)),
        key=lambda i: semantic_scores[i],
        reverse=True
    )

    keyword_ranking = sorted(
        range(len(rows)),
        key=lambda i: keyword_scores[i],
        reverse=True
    )

    # Reciprocal Rank Fusion
    rrf_scores = {}

    for ranking in (semantic_ranking, keyword_ranking):
        for rank, index in enumerate(ranking, start=1):
            rrf_scores[index] = (
                rrf_scores.get(index, 0) + 1 / (60 + rank)
            )

    ranked = sorted(
        rrf_scores,
        key=lambda i: rrf_scores[i],
        reverse=True
    )[:n_results]

    return {
        "documents": [rows[i][1] for i in ranked],
        "ids": [rows[i][0] for i in ranked],
        "metadatas": [
            json.loads(rows[i][2]) for i in ranked
        ],
        "distances": [
            1 - semantic_scores[i] for i in ranked
        ]
    }


def ingest_knowledge_base():
    with open(KNOWLEDGE_PATH, "r", encoding="utf-8") as file:
        content = file.read()

    add_document(
        content,
        source="kestrel_knowledge.md"
    )


class VectorStore:
    def count(self) -> int:
        with get_connection() as conn:
            return conn.execute(
                "SELECT COUNT(*) FROM documents"
            ).fetchone()[0]


collection = VectorStore()
