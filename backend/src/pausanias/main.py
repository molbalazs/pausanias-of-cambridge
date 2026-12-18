from fastapi import FastAPI

from pausanias import __version__

app = FastAPI(title="Pausanias of Cambridge", version=__version__)


@app.get("/")
def hello() -> dict[str, str]:
    return {"message": "Hello, world, from Pausanias of Cambridge"}


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "version": __version__}
