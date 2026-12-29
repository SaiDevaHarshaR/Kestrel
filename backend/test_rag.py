from backend.app.agents.first_graph import graph

questions = [
    "How does Kestrel retrieve and select context?",
    "Explain Kestrel's LangGraph workflow."
]

for question in questions:
    result = graph.invoke({
        "question": question,
        "status": "pending",
        "category": ""
    })

    print("\nQUESTION:", question)
    print("ANSWER:", result["answer"])
    print("-" * 70)