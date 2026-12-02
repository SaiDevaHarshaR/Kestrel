# Kestrel — Technical Architecture

## 1. System Overview

Kestrel is an AI Engineer Digital Twin built with Next.js, FastAPI, LangGraph, Google Gemini and a SQLite-backed vector store.

The system accepts questions through a frontend chat interface, retrieves relevant engineering knowledge, constructs a token-budgeted context and generates an answer using Gemini.

## 2. Technology Stack

- Frontend: Next.js, React and TypeScript.
- Backend: Python and FastAPI.
- Agent orchestration: LangGraph.
- Generation model: gemini-3.5-flash-lite.
- Embedding model: gemini-embedding-001.
- Vector persistence: SQLite.
- Knowledge source: Markdown files.
- Embedding similarity: cosine similarity.
- Keyword retrieval: BM25.
- Ranking fusion: Reciprocal Rank Fusion (RRF).

## 3. Request Lifecycle

1. The frontend submits a question to POST /chat.
2. FastAPI validates the request using ChatRequest.
3. FastAPI invokes the LangGraph workflow.
4. The retrieval node calls build_budgeted_context().
5. The context builder retrieves relevant documents.
6. The token manager selects chunks within the supplied token budget.
7. The classification node determines whether the question is technical or general.
8. LangGraph routes the question to the corresponding response node.
9. The selected node sends the question and retrieved context to Gemini.
10. FastAPI returns the generated answer and category.

## 4. Knowledge Ingestion

The vector store reads Markdown knowledge files.

The ingestion pipeline:

1. Reads the Markdown source.
2. Splits content by Markdown headings.
3. Splits each section into smaller overlapping chunks.
4. Uses chunk size 800 characters and overlap 120 characters.
5. Generates embeddings using gemini-embedding-001.
6. Stores document text, metadata and embeddings in SQLite.

Metadata includes source filename, chunk index and section heading.

Re-ingestion deletes previous chunks for the same source before inserting the new chunks. This prevents obsolete chunks from remaining after document updates.

## 5. Retrieval Architecture

Kestrel uses two retrieval signals.

### Semantic Retrieval

- Generates an embedding for the user's question.
- Loads stored document embeddings.
- Calculates cosine similarity.
- Ranks documents by semantic similarity.

### Keyword Retrieval

- Tokenizes the query and documents.
- Calculates BM25 relevance scores.
- Ranks documents based on keyword relevance.

### Reciprocal Rank Fusion

The semantic and BM25 rankings are combined using Reciprocal Rank Fusion.

The fusion score is calculated as:

RRF(d) = sum(1 / (k + rank(d)))

The current implementation uses k = 60.

The highest-ranked documents are returned to the context builder.

## 6. Context Engineering

The context builder calls the retrieval function and passes the results to the token manager.

The token manager:

- Uses Gemini token counting.
- Checks whether candidate context fits the supplied token budget.
- Selects chunks that fit.
- Combines selected chunks into a context string.

The current implementation uses a 10,000-token input budget in the LangGraph retrieval node.

## 7. LangGraph Workflow

The graph uses a shared state containing:

- question
- status
- category
- context
- answer

The workflow consists of:

START
→ retrieve_context
→ process_question
→ analyze_question
→ technical_agent OR general_agent
→ END

Question classification currently uses keyword-based rules.

Both response nodes use the retrieved context and Gemini to generate answers. They are instructed not to invent information that is absent from the context.

## 8. API Layer

FastAPI exposes:

### POST /chat

Input:
- query: string

Output:
- answer: string
- category: string

### GET /health

Returns application health status and application name.

CORS currently permits the local frontend origins localhost:3000 and localhost:3010.

## 9. Current Limitations

- Retrieval quality still needs systematic evaluation.
- RRF is implemented, but there is no dedicated cross-encoder reranker.
- Classification is keyword-based.
- Context selection is token-budget based, not a learned relevance selector.
- Conversation memory is not yet implemented.
- GraphRAG is a future roadmap item, not a current capability.
- Retrieval and generation need a repeatable evaluation dataset.

## 10. Important Architecture Distinction

The current implementation uses hybrid retrieval with semantic similarity, BM25 and RRF.

It does not currently implement GraphRAG, hierarchical memory, conversation memory or a dedicated neural reranker.
