from fastapi import FastAPI, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings, Settings
from .core.dependencies import get_settings
from .agents.first_graph import graph
from typing import Annotated
from fastapi import HTTPException
from pydantic import BaseModel, StringConstraints
app = FastAPI(
    title=settings.app_name,
    version=settings.app_version
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3010"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
querytext = Annotated[str,StringConstraints(min_length=1, max_length=4000,strip_whitespace=True)]
class ChatRequest(BaseModel):
    query: querytext
class HealthCheck(BaseModel):
    status: str
    app_name: str
class ChatResponse(BaseModel):
    answer: str
    category: str

@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    try:
        result = graph.invoke({
            "question": request.query,
            "status": "pending",
            "category": ""
        })

        return ChatResponse(
            answer=result["answer"],
            category=result["category"]
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred while processing your request."
        )

@app.get(
    "/health",
    status_code=status.HTTP_200_OK,
    response_model=HealthCheck
)
async def health(
    config: Settings = Depends(get_settings)
) -> HealthCheck:
    return HealthCheck(
        status="OK",
        app_name=config.app_name
    )