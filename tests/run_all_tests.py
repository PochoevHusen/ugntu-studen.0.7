"""
Simple smoke-test runner for the current UGNTU student guide project.
"""

import json
import requests


BASE_URL = "http://localhost:3000"
BACKEND_URL = "http://localhost:8080"


results = {
    "passed": 0,
    "failed": 0,
    "tests": []
}


def test(name: str, func):
    try:
        func()
        results["passed"] += 1
        results["tests"].append({"name": name, "status": "PASS"})
        print(f"  PASS {name}")
    except Exception as e:
        results["failed"] += 1
        results["tests"].append({"name": name, "status": "FAIL", "error": str(e)})
        print(f"  FAIL {name}: {e}")


print("\n" + "=" * 70)
print("UGNTU STUDENT GUIDE SMOKE TESTS")
print("=" * 70)

print("\nBackend API")
print("-" * 70)


def test_backend_health():
    r = requests.get(f"{BACKEND_URL}/api/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_backend_departments():
    r = requests.get(f"{BACKEND_URL}/api/departments")
    assert r.status_code == 200
    data = r.json()
    assert data["success"] is True
    assert len(data["data"]) >= 4


def test_backend_department_dormitory():
    r = requests.get(f"{BACKEND_URL}/api/department/dormitory")
    assert r.status_code == 200
    data = r.json()
    assert data["data"]["id"] == "dormitory"


def test_backend_freshmen():
    r = requests.get(f"{BACKEND_URL}/api/freshmen-info")
    assert r.status_code == 200
    data = r.json()
    assert "steps" in data["data"]
    assert len(data["data"]["steps"]) > 0


def test_backend_404():
    r = requests.get(f"{BACKEND_URL}/api/department/nonexistent")
    assert r.status_code == 404


test("Health check", test_backend_health)
test("Get departments", test_backend_departments)
test("Get dormitory department", test_backend_department_dormitory)
test("Get freshmen info", test_backend_freshmen)
test("404 for nonexistent department", test_backend_404)

print("\nFrontend")
print("-" * 70)


def test_frontend_homepage():
    r = requests.get(BASE_URL)
    assert r.status_code == 200
    assert "DOCTYPE" in r.text


def test_frontend_assets():
    r = requests.get(BASE_URL)
    assert "assets" in r.text or ".js" in r.text


def test_frontend_title():
    r = requests.get(BASE_URL)
    assert "USPTU Student Guide" in r.text


test("Homepage accessible", test_frontend_homepage)
test("Assets referenced", test_frontend_assets)
test("Title is current", test_frontend_title)

print("\n" + "=" * 70)
print("TEST RESULTS")
print("=" * 70)

total = results["passed"] + results["failed"]
pass_rate = (results["passed"] / total * 100) if total > 0 else 0

print(f"\nPassed: {results['passed']}/{total}")
print(f"Failed: {results['failed']}/{total}")
print(f"Pass rate: {pass_rate:.1f}%")

if results["failed"] > 0:
    print("\nFailed tests:")
    for t in results["tests"]:
        if t["status"] == "FAIL":
            print(f"  - {t['name']}: {t.get('error', 'Unknown error')}")

print("\n" + "=" * 70)

if results["failed"] == 0:
    print("All tests passed.")
else:
    print(f"{results['failed']} test(s) failed.")

print("=" * 70 + "\n")

with open("test_results.json", "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2, ensure_ascii=False)

print("Results saved to test_results.json\n")

exit(0 if results["failed"] == 0 else 1)
