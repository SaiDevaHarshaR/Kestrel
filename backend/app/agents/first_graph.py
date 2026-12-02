from langgraph.graph import StateGraph, START, END
from typing import TypedDict, Literal
from ..llm.client import client
from ..llm.service import generate_response
from google.genai import errors
import time
from .context_builder import build_budgeted_context


class State(TypedDict):
    question: str
    status: str
    category: str
    context: str
    prompt: str
    answer: str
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