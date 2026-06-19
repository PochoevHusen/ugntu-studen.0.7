"""
Backend API smoke tests for the current UGNTU student guide application.
"""

import requests


BACKEND_URL = "http://localhost:8080"


class TestBackendAPI:
    """Tests for the current Hono backend."""

    def test_health_check(self):
        response = requests.get(f"{BACKEND_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert "timestamp" in data

    def test_get_departments(self):
        response = requests.get(f"{BACKEND_URL}/api/departments")
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert "data" in data
        assert len(data["data"]) >= 4
        assert "dormitory" in data["data"]

    def test_get_department_by_id(self):
        response = requests.get(f"{BACKEND_URL}/api/department/dormitory")
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert "data" in data
        assert data["data"]["id"] == "dormitory"
        assert "faq" in data["data"]
        assert len(data["data"]["faq"]) > 0

    def test_get_freshmen_info(self):
        response = requests.get(f"{BACKEND_URL}/api/freshmen-info")
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert "data" in data
        assert "title" in data["data"]
        assert "steps" in data["data"]
        assert len(data["data"]["steps"]) > 0

    def test_department_not_found(self):
        response = requests.get(f"{BACKEND_URL}/api/department/nonexistent")
        assert response.status_code == 404
        data = response.json()
        assert data["success"] is False
