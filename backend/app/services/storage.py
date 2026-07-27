import json
import threading
from pathlib import Path

# One lock shared across all file operations in this simple single-process
# setup. Good enough for a JSON-file "database" at this scale; a real DB
# would handle this properly, but the assignment calls for JSON storage.
_lock = threading.Lock()


def _ensure_file(path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists():
        path.write_text("[]", encoding="utf-8")


def read_all(path: Path) -> list:
    """Read the full list of records from a JSON file. Returns [] if missing."""
    with _lock:
        _ensure_file(path)
        with open(path, "r", encoding="utf-8") as f:
            try:
                return json.load(f)
            except json.JSONDecodeError:
                return []


def write_all(path: Path, records: list) -> None:
    """Overwrite the JSON file with the full list of records."""
    with _lock:
        _ensure_file(path)
        with open(path, "w", encoding="utf-8") as f:
            json.dump(records, f, indent=2, ensure_ascii=False)


def find_one(path: Path, predicate) -> dict | None:
    """Return the first record matching predicate(record) -> bool, or None."""
    for record in read_all(path):
        if predicate(record):
            return record
    return None


def insert(path: Path, record: dict) -> dict:
    """Append a record and persist it."""
    records = read_all(path)
    records.append(record)
    write_all(path, records)
    return record


def update_one(path: Path, record_id: str, updates: dict) -> dict | None:
    """Merge `updates` into the record with id == record_id. Returns updated record or None."""
    records = read_all(path)
    updated = None
    for r in records:
        if r.get("id") == record_id:
            r.update(updates)
            updated = r
            break
    if updated is not None:
        write_all(path, records)
    return updated


def delete_one(path: Path, record_id: str) -> bool:
    """Remove the record with id == record_id. Returns True if something was deleted."""
    records = read_all(path)
    filtered = [r for r in records if r.get("id") != record_id]
    if len(filtered) == len(records):
        return False
    write_all(path, filtered)
    return True