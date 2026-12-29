from backend.app.rag.vector_store import retrieve_documents

result = retrieve_documents("Explain Kestrel RAG architecture", 10)

for i, metadata in enumerate(result["metadatas"]):
    print(
        i + 1,
        metadata.get("source"),
        "|",
        metadata.get("section")
    )
