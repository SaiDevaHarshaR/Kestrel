
from .token_manager import select_chunks
from ..rag.vector_store import retrieve_documents


def build_context(retrieval_result: dict) -> str:
    documents = retrieval_result.get("documents") or []
    ids = retrieval_result.get("ids") or []
    metadata = retrieval_result.get("metadatas") or []

    chunks = []

    for i, document in enumerate(documents):
        chunks.append(
            f"Chunk ID: {ids[i]}\n"
            f"Source: {metadata[i].get('source', 'Unknown')}\n"
            f"Content: {document}"
        )

    return "\n\n".join(chunks) if chunks else "No retrieval results"


def build_budgeted_context(question: str, input_budget: int) -> str:
    results = retrieve_documents(question, 10)

    query = question.lower()

    architecture_query = (
        "kestrel" in query
        and any(
            term in query
            for term in (
                "architecture",
                "rag",
                "retrieval",
                "workflow",
                "langgraph",
                "context",
            )
        )
    )

    if architecture_query:
        selected_indices = [
            i
            for i, metadata in enumerate(results["metadatas"])
            if metadata.get("source") == "kestrel_architecture.md"
        ]

        if selected_indices:
            results = {
                key: [values[i] for i in selected_indices]
                if isinstance(values, list)
                else values
                for key, values in results.items()
            }

    return select_chunks(results, input_budget)
