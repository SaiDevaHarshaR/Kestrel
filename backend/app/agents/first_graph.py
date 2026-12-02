def analyze_question(state: State):
    question = state["question"].lower()

    technical_keywords = [
        "python", "code", "api", "llm", "agent",
        "rag", "database", "architecture", "model",
        "backend", "frontend", "deployment"
    ]

    category = (
        "technical"
        if any(word in question for word in technical_keywords)
        else "general"
    )

    return {"category": category}