from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from live_state import generate_state

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "Clinexia Backend Running"}

@app.get("/live-state")
def live_state():
    return generate_state()
