#!/usr/bin/env python3
"""Update public/gbox-source.json with the newly published GitHub Release .ipa URL and byte size."""

import json
import sys
from pathlib import Path


def main() -> None:
    if len(sys.argv) != 5:
        raise SystemExit("Usage: update_gbox_source.py <version> <iso_date> <download_url> <size_bytes>")

    version, iso_date, dl_url, size_str = sys.argv[1:]
    size_bytes = int(size_str)

    path = Path(__file__).resolve().parent.parent / "public" / "gbox-source.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    app = data["apps"][0]

    note = f"Automated macOS build v{version} with daily 6 AM IST Current Affairs sync."
    app["version"] = version
    app["versionDate"] = iso_date
    app["versionDescription"] = note
    app["downloadURL"] = dl_url
    app["size"] = size_bytes

    versions = [v for v in app.get("versions", []) if v.get("version") != version and v.get("version") != "1.0.0"]
    versions.insert(
        0,
        {
            "version": version,
            "date": iso_date,
            "downloadURL": dl_url,
            "size": size_bytes,
            "localizedDescription": note,
        },
    )
    app["versions"] = versions[:8]
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Updated {path} -> v{version} ({size_bytes} bytes)")


if __name__ == "__main__":
    main()
