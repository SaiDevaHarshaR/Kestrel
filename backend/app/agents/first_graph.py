
from langgraph.graph import StateGraph, START, END
from typing import TypedDict, Literal
from ..llm.service import generate_response
from .context_builder import build_budgeted_context


class State(TypedDict):
    question: str
    status: str
    category: str
    context: str
    answer: str


def retrieve_context(state: State):
    context = build_budgeted_context(state["question"], 10000)
    return {"context": context}


def process_question(state: State):
    return {"status": "processed"}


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


def technical_agent(state: State):

    prompt = f"""
You are Kestrel's senior AI engineering assistant.

Answer the user's technical question clearly, accurately, and
with sufficient technical depth.

Instructions:
1. Use the supplied context as the source of truth.
2. Explain relevant components and how they interact.
3. For architecture questions, explain the flow step by step.
4. Explain technical terms when useful.
5. Use headings and bullet points for readability.
6. Do not confuse Kestrel with other projects mentioned in the context.
7. Never claim that a planned feature is already implemented.
8. If a specific detail is missing, identify that limitation
   instead of inventing an answer.

Context:
{state["context"]}

Question:
{state["question"]}
"""


    answer = generate_response(prompt)
    return {"status": "technical_reviewed", "answer": answer}


def general_agent(state: State):
    prompt = f"""
    You are Kestrel's general assistant.
    Use ONLY the supplied context.
    If the answer isn't present in the context, explicitly say
    you don't have enough information.

    Context:
    {state["context"]}

    Question:
    {state["question"]}
    """

    answer = generate_response(prompt)
    return {"status": "general_reviewed", "answer": answer}


def route_question(state: State) -> Literal["technical_agent", "general_agent"]:
    if state["category"] == "technical":
        return "technical_agent"
    return "general_agent"


graph = (
    StateGraph(State)
    .add_node("retrieve_context", retrieve_context)
    .add_node("process_question", process_question)
    .add_node("analyze_question", analyze_question)
    .add_node("technical_agent", technical_agent)
    .add_node("general_agent", general_agent)
    .add_edge(START, "retrieve_context")
    .add_edge("retrieve_context", "process_question")
    .add_edge("process_question", "analyze_question")
    .add_conditional_edges(
        "analyze_question",
        route_question,
        {
            "technical_agent": "technical_agent",
            "general_agent": "general_agent"
        }
    )
    .add_edge("technical_agent", END)
    .add_edge("general_agent", END)
    .compile()
)
