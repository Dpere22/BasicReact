from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="Basic Backend",
    summary="Get info from database"
)



app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)


# A Pydantic model describes the shape of the data, the same way a TypeScript
# interface does on the frontend. FastAPI uses it to validate the response and
# to generate the docs at /docs automatically.
class City(BaseModel):
    id: int
    name: str


CITIES = [
    City(id=1, name="New York"),
    City(id=2, name="Chicago"),
    City(id=3, name="SLC"),
    City(id=4, name="Austin"),
    City(id=5, name="Seattle"),
]


@app.get("/")
def read_root():
    return {"Hello" : "World"}


# response_model tells FastAPI (and the docs) that this route returns a list of
# City objects. Returning the list is enough; FastAPI serializes it to JSON.
@app.get("/cities", response_model=list[City])
def get_cities():
    return CITIES
