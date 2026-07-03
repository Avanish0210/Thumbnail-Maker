from sqlmodel import SQLModel, create_engine, Session
from config import DATBASE_URL

engine = create_engine(DATBASE_URL, echo=False, connect_args={"check_same_thread": False})


def create_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session