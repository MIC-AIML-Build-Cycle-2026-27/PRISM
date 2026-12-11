from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_list_groups() -> None:
    response = client.get("/groups")
    assert response.status_code == 200
    assert len(response.json()) == 3


def test_list_messages() -> None:
    response = client.get("/groups/goa/messages")
    assert response.status_code == 200
    assert response.json()


def test_send_message() -> None:
    response = client.post("/groups/goa/messages", json={"body": "Testing"})
    assert response.status_code == 201
    assert response.json()["body"] == "Testing"


def test_ai_query() -> None:
    response = client.post("/groups/goa/ai/query", json={"text": "Find a hotel"})
    assert response.status_code == 200
    assert response.json()["intent"] == "mock"


def test_missing_group() -> None:
    response = client.get("/groups/unknown/messages")
    assert response.status_code == 404
