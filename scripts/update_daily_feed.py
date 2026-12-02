#!/usr/bin/env python3
"""
TSPSC / TGPSC Group 1 Daily Auto-Updater
Fetches public RSS feeds (The Hindu, Indian Express, Telangana Today, PIB),
filters for TSPSC Group 1 exam relevance, checks official portals,
optionally enhances briefs & daily MCQs via Gemini API if GEMINI_API_KEY is set,
and generates:
  - public/data/daily_feed.json
  - public/data/monthly_archive.json
  - public/data/archive_history.json
"""

from __future__ import annotations

import datetime as dt
import hashlib
import html
import json
import os
import re
import ssl
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "public" / "data"
DAILY_FEED_PATH = DATA_DIR / "daily_feed.json"
MONTHLY_ARCHIVE_PATH = DATA_DIR / "monthly_archive.json"
HISTORY_PATH = DATA_DIR / "archive_history.json"

IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

RSS_SOURCES = [
    ("The Hindu (National)", "national", "https://www.thehindu.com/news/national/feeder/default.rss"),
    ("The Hindu (Telangana)", "telangana", "https://www.thehindu.com/news/national/telangana/feeder/default.rss"),
    ("The Hindu (Hyderabad)", "telangana", "https://www.thehindu.com/news/cities/Hyderabad/feeder/default.rss"),
    ("The Hindu (Editorial)", "editorial", "https://www.thehindu.com/opinion/editorial/feeder/default.rss"),
    ("The Hindu (Economy)", "economy", "https://www.thehindu.com/business/Economy/feeder/default.rss"),
    ("The Hindu (Sci-Tech)", "scitech", "https://www.thehindu.com/sci-tech/science/feeder/default.rss"),
    ("The Hindu (Tech)", "scitech", "https://www.thehindu.com/sci-tech/technology/feeder/default.rss"),
    ("The Hindu (Environment)", "scitech", "https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss"),
    ("Indian Express (Explained)", "editorial", "https://indianexpress.com/section/explained/feed/"),
    ("Indian Express (Editorials)", "editorial", "https://indianexpress.com/section/opinion/editorials/feed/"),
    ("Indian Express (Economy)", "economy", "https://indianexpress.com/section/business/economy/feed/"),
    ("Telangana Today (State)", "telangana", "https://telanganatoday.com/telangana/feed"),
    ("Telangana Today (Hyderabad)", "telangana", "https://telanganatoday.com/hyderabad/feed"),
    ("PIB India", "official", "https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3"),
]

OFFICIAL_PORTALS = [
    ("TGPSC Official Portal", "https://www.tgpsc.gov.in/", "Check Group 1 exam schedules, notifications & syllabus"),
    ("Telangana State Portal (Socio-Economic Outlook)", "https://www.telangana.gov.in/", "Planning Dept Socio-Economic Outlook & state schemes"),
    ("Union Budget & Economic Survey", "https://www.indiabudget.gov.in/", "Official Union Budget & Economic Survey documents"),
    ("NCERT Official e-Books", "https://ncert.nic.in/textbook.php", "Class 11-12 Geography, Sociology & Fine Arts PDFs"),
    ("Press Information Bureau (PIB)", "https://www.pib.gov.in/", "Official Govt of India releases & cabinet decisions"),
]

EXCLUDE_PATTERNS = re.compile(
    r"\b(horoscope|astrology|box office|trailer|bollywood|tollywood|gossip|cricket match|"
    r"ipl auction|murder accused|suicide|robbery|rape case|arrested for theft|celebrity|fashion week|"
    r"viral video|bigg boss|sensex opens|nifty jumps|gold price today|petrol price)\b",
    re.I,
)

TOPIC_RULES: list[tuple[str, str, list[str], re.Pattern[str]]] = [
    (
        "Telangana Economy & Policies",
        "Paper IV (Economy & Dev)",
        ["Prelims", "Paper IV (Economy & Dev)"],
        re.compile(r"\b(telangana|hyderabad|rythu|gruha jyothi|indiramma|ts-ipass|gsdp|singareni|kaleshwaram|musi|metro|pharma city|t-hub|revanth|telangana budget|socio-economic)\b", re.I),
    ),
    (
        "Polity & Governance",
        "Paper III (Society & Polity)",
        ["Prelims", "Paper III (Society & Polity)"],
        re.compile(r"\b(supreme court|constitution|article \d+|parliament|lok sabha|rajya sabha|governor|election commission|bill|ordinance|high court|collegium|federal|panchayat|cabinet|niti aayog)\b", re.I),
    ),
    (
        "Indian Economy",
        "Paper IV (Economy & Dev)",
        ["Prelims", "Paper IV (Economy & Dev)"],
        re.compile(r"\b(rbi|reserve bank|inflation|cpi|gdp|fiscal|repo rate|mpc|sebi|gst|budget|economic survey|export|import|rupee|fdi|msme|agriculture|msp|banking)\b", re.I),
    ),
    (
        "Science & Technology",
        "Paper V (S&T & DI)",
        ["Prelims", "Paper V (S&T & DI)"],
        re.compile(r"\b(isro|space|satellite|drdo|missile|quantum|ai |artificial intelligence|semiconductor|biotech|crispr|vaccine|genome|nuclear|hydrogen|climate tech|5g|6g|nasa)\b", re.I),
    ),
    (
        "Environment & Ecology",
        "Paper V (S&T & DI)",
        ["Prelims", "Paper V (S&T & DI)"],
        re.compile(r"\b(climate|biodiversity|tiger|wetland|ramsar|carbon|emission|renewable|solar|forest|wildlife|cop\d+|pollution|monsoon|cyclone|river|glacier)\b", re.I),
    ),
    (
        "Telangana History & Culture",
        "Paper II (History & Geography)",
        ["Prelims", "Paper II (History & Geography)"],
        re.compile(r"\b(kakatiya|ramappa|golconda|charminar|satavahana|bathukamma|bonalu|medaram|sammakka|heritage|archaeolog|unesco|telangana culture)\b", re.I),
    ),
]


def clean_html(raw: str) -> str:
    if not raw:
        return ""
    text = html.unescape(raw)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def make_id(text: str) -> str:
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:12]


def fetch_bytes(url: str, timeout: int = 12) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
        return resp.read()


def parse_rss_items(source_name: str, edition_type: str, xml_bytes: bytes, limit: int = 14) -> list[dict[str, Any]]:
    root = ET.fromstring(xml_bytes)
    items = root.findall(".//item")
    if not items:
        items = root.findall(".//{http://www.w3.org/2005/Atom}entry")

    parsed: list[dict[str, Any]] = []
    for node in items[:limit]:
        title = clean_html(node.findtext("title") or node.findtext("{http://www.w3.org/2005/Atom}title") or "")
        link = (node.findtext("link") or "").strip()
        if not link:
            link_el = node.find("{http://www.w3.org/2005/Atom}link")
            if link_el is not None:
                link = link_el.attrib.get("href", "").strip()
        desc = clean_html(
            node.findtext("description")
            or node.findtext("{http://purl.org/rss/1.0/modules/content/}encoded")
            or node.findtext("{http://www.w3.org/2005/Atom}summary")
            or ""
        )
        pub_date = clean_html(
            node.findtext("pubDate")
            or node.findtext("{http://www.w3.org/2005/Atom}updated")
            or ""
        )

        if not title or len(title) < 12:
            continue
        combined = f"{title} {desc}"
        if EXCLUDE_PATTERNS.search(combined):
            continue

        parsed.append(
            {
                "title": title,
                "url": link,
                "raw_desc": desc[:600],
                "published_raw": pub_date,
                "source": source_name,
                "editionType": edition_type,
            }
        )
    return parsed


def classify_item(raw: dict[str, Any], ist_date: str) -> tuple[int, dict[str, Any]]:
    text = f"{raw['title']} {raw['raw_desc']}"
    subject = "Current Affairs & Essay"
    paper_tags = ["Prelims", "Paper I (Essay)"]
    score = 1

    if raw["editionType"] in ("editorial", "official"):
        score += 3
    if raw["editionType"] == "telangana":
        score += 2

    matched_subjects = []
    for subj, primary_paper, tags, pattern in TOPIC_RULES:
        hits = len(pattern.findall(text))
        if hits > 0:
            score += hits * 2
            matched_subjects.append((hits, subj, primary_paper, tags))

    if matched_subjects:
        matched_subjects.sort(key=lambda x: x[0], reverse=True)
        _, subject, _, paper_tags = matched_subjects[0]
        if raw["editionType"] == "editorial" and "Paper I (Essay)" not in paper_tags:
            paper_tags = [*paper_tags, "Paper I (Essay)"]

    # Force Telangana tag if from Telangana sources and unmatched
    if raw["editionType"] == "telangana" and subject == "Current Affairs & Essay":
        subject = "Telangana Economy & Policies"
        paper_tags = ["Prelims", "Paper IV (Economy & Dev)"]

    summary = raw["raw_desc"] if len(raw["raw_desc"]) >= 30 else raw["title"]
    if len(summary) > 320:
        summary = summary[:317].rsplit(" ", 1)[0] + "..."

    prelims_bullets = [
        f"Source Focus: {raw['source']} — mapped to {subject}.",
        f"Key Point: {summary[:160]}",
    ]
    mains_angle = (
        f"Use as a contemporary example/data point under {', '.join(paper_tags)} "
        f"(connect national policy with Telangana state implementation)."
    )

    item = {
        "id": make_id(f"{raw['title']}|{raw['url']}"),
        "title": raw["title"],
        "source": raw["source"],
        "editionType": raw["editionType"],
        "publishedAt": raw["published_raw"] or ist_date,
        "url": raw["url"],
        "paperTags": paper_tags,
        "subject": subject,
        "summary": summary,
        "prelimsBullets": prelims_bullets,
        "mainsAngle": mains_angle,
        "essayTheme": subject if "Paper I (Essay)" in paper_tags else None,
    }
    return score, item


def build_fallback_daily_mcqs(items: list[dict[str, Any]], ist_date: str) -> list[dict[str, Any]]:
    """Deterministic fallback MCQs anchored in today's curated items when no LLM key is set."""
    top = items[:5]
    mcqs: list[dict[str, Any]] = []
    subjects_pool = [
        "Polity & Governance",
        "Indian Economy",
        "Telangana Economy & Policies",
        "Science & Technology",
        "Environment & Ecology",
    ]
    for idx, item in enumerate(top):
        correct_subj = item["subject"]
        distractors = [s for s in subjects_pool if s != correct_subj][:3]
        opts = [correct_subj, *distractors]
        # Deterministic rotation by index
        shift = idx % 4
        rotated = opts[shift:] + opts[:shift]
        correct_idx = rotated.index(correct_subj)
        mcqs.append(
            {
                "id": f"daily-{ist_date}-{idx+1}",
                "subject": correct_subj,
                "bookId": "ca-monthly-compilations",
                "paper": item["paperTags"][0] if item["paperTags"] else "Prelims",
                "difficulty": "Moderate",
                "type": "single",
                "stem": f"[Daily CA • {ist_date}] \"{item['title']}\" — Which TSPSC Group 1 syllabus domain & paper does this development primarily fall under?",
                "options": rotated,
                "correctIndex": correct_idx,
                "explanation": f"{item['summary']} (Source: {item['source']}). Mapped to {', '.join(item['paperTags'])}.",
                "sourceTag": f"Auto-Updated • {item['source']}",
            }
        )
    return mcqs


def build_fallback_essay_prompt(items: list[dict[str, Any]], ist_date: str) -> dict[str, Any]:
    editorials = [i for i in items if i["editionType"] == "editorial"]
    ts_items = [i for i in items if i["editionType"] == "telangana"]
    headline = editorials[0]["title"] if editorials else (items[0]["title"] if items else "Cooperative Federalism & Inclusive Growth")
    ts_ref = ts_items[0]["title"] if ts_items else "Telangana's welfare & industrial policy architecture"

    return {
        "id": f"daily-essay-{ist_date}",
        "paper": "Paper I (Essay)",
        "marks": 50,
        "durationMin": 45,
        "sourceBook": "Daily Editorial Digest (The Hindu / IE + Telangana Today)",
        "question": f"Inspired by today's editorial ('{headline}'): Evaluate the policy trade-offs between institutional reform, fiscal sustainability, and citizen welfare in India and Telangana.",
        "modelStructure": {
            "intro": f"Open with context from '{headline}' and frame the constitutional & developmental balance required across Centre and States.",
            "bodyPoints": [
                "Governance & Constitutional Angle: Institutional accountability, transparency, and federal coordination.",
                "Economic & Fiscal Dimension: Resource mobilization vs targeted expenditure and long-term capital creation.",
                f"Telangana Context: Connect with recent state developments such as '{ts_ref}'.",
                "Global / Comparative Best Practice & Implementation Bottlenecks.",
            ],
            "telanganaOrDataLink": f"Cite Telangana Socio-Economic Outlook indicators alongside today's state update: '{ts_ref}'.",
            "conclusion": "Conclude with a forward-looking roadmap combining evidence-based policy, digital public infrastructure, and decentralized governance.",
        },
    }


def try_gemini_enhancement(items: list[dict[str, Any]], ist_date: str) -> tuple[bool, list[dict[str, Any]], dict[str, Any] | None]:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key or not items:
        return False, [], None

    digest_lines = [
        f"{idx+1}. [{it['source']} | {it['subject']}] {it['title']} — {it['summary']}"
        for idx, it in enumerate(items[:15])
    ]
    prompt = (
        f"You are a TSPSC/TGPSC Group 1 mentor. Today is {ist_date}. Based ONLY on these verified news headlines/summaries:\n"
        + "\n".join(digest_lines)
        + "\n\nReturn strict JSON with keys:\n"
        '1) "dailyMcqs": array of 5 TSPSC Prelims MCQs (fields: stem, options [4 strings], correctIndex (0-3), subject, paper, explanation, sourceTag).\n'
        '2) "dailyEssayPrompt": object (question, intro, bodyPoints [4 strings], telanganaOrDataLink, conclusion).\n'
        '3) "itemBullets": object mapping 1-based headline index string ("1".."8") to {"prelimsBullets": [2 concise strings], "mainsAngle": string}.\n'
        "Ensure factual precision and zero hallucinated numbers."
    )

    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    payload = json.dumps(
        {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.25},
        }
    ).encode("utf-8")

    try:
        req = urllib.request.Request(
            url,
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        raw_text = data["candidates"][0]["content"]["parts"][0]["text"]
        parsed = json.loads(raw_text)

        item_bullets = parsed.get("itemBullets", {})
        for k, val in item_bullets.items():
            try:
                idx = int(k) - 1
                if 0 <= idx < len(items) and isinstance(val, dict):
                    if isinstance(val.get("prelimsBullets"), list) and val["prelimsBullets"]:
                        items[idx]["prelimsBullets"] = [str(x) for x in val["prelimsBullets"][:3]]
                    if val.get("mainsAngle"):
                        items[idx]["mainsAngle"] = str(val["mainsAngle"])
            except Exception:
                continue

        mcqs: list[dict[str, Any]] = []
        for idx, q in enumerate(parsed.get("dailyMcqs", [])[:5]):
            opts = q.get("options", [])
            if len(opts) == 4 and isinstance(q.get("correctIndex"), int) and 0 <= q["correctIndex"] <= 3:
                mcqs.append(
                    {
                        "id": f"daily-ai-{ist_date}-{idx+1}",
                        "subject": str(q.get("subject", "Current Affairs & Essay")),
                        "bookId": "ca-monthly-compilations",
                        "paper": str(q.get("paper", "Prelims")),
                        "difficulty": "Moderate",
                        "type": "single",
                        "stem": str(q.get("stem", "")),
                        "options": [str(o) for o in opts],
                        "correctIndex": q["correctIndex"],
                        "explanation": str(q.get("explanation", "")),
                        "sourceTag": str(q.get("sourceTag", f"Gemini Daily Digest • {ist_date}")),
                    }
                )

        ep = parsed.get("dailyEssayPrompt")
        essay_obj = None
        if isinstance(ep, dict) and ep.get("question"):
            essay_obj = {
                "id": f"daily-essay-ai-{ist_date}",
                "paper": "Paper I (Essay)",
                "marks": 50,
                "durationMin": 45,
                "sourceBook": "AI-Synthesized Daily Editorial Prompt",
                "question": str(ep["question"]),
                "modelStructure": {
                    "intro": str(ep.get("intro", "")),
                    "bodyPoints": [str(p) for p in ep.get("bodyPoints", [])[:4]],
                    "telanganaOrDataLink": str(ep.get("telanganaOrDataLink", "")),
                    "conclusion": str(ep.get("conclusion", "")),
                },
            }

        return bool(mcqs), mcqs, essay_obj
    except Exception as exc:
        print(f"[WARN] Gemini enhancement skipped/failed ({type(exc).__name__}: {exc})")
        return False, [], None


def check_official_portals(ist_now_str: str) -> list[dict[str, str]]:
    results = []
    for name, url, note in OFFICIAL_PORTALS:
        status_note = note
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT}, method="HEAD")
            ctx = ssl.create_default_context()
            with urllib.request.urlopen(req, timeout=8, context=ctx) as resp:
                status_note = f"Live (HTTP {resp.status}) — {note}"
        except Exception:
            status_note = f"Portal link ready — {note}"
        results.append(
            {
                "name": name,
                "url": url,
                "lastChecked": ist_now_str,
                "note": status_note,
            }
        )
    return results


def update_monthly_archive(items: list[dict[str, Any]], ist_now: dt.datetime) -> None:
    history: dict[str, dict[str, Any]] = {}
    if HISTORY_PATH.exists():
        try:
            loaded = json.loads(HISTORY_PATH.read_text(encoding="utf-8"))
            if isinstance(loaded, dict):
                history = loaded
        except Exception:
            history = {}

    month_key = ist_now.strftime("%Y-%m")
    for it in items:
        history[it["id"]] = {
            "id": it["id"],
            "monthKey": month_key,
            "title": it["title"],
            "source": it["source"],
            "editionType": it["editionType"],
            "subject": it["subject"],
            "paper": it["paperTags"][0] if it["paperTags"] else "Prelims",
            "date": ist_now.strftime("%Y-%m-%d"),
        }

    # Keep rolling ~600 items max so repo stays crisp
    trimmed = dict(list(history.items())[-600:])
    HISTORY_PATH.write_text(json.dumps(trimmed, indent=2, ensure_ascii=False), encoding="utf-8")

    # Build monthly rollup matching Vision IAS (National) + Shine India (Telangana)
    by_month: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for entry in trimmed.values():
        by_month[entry.get("monthKey", month_key)].append(entry)

    months_out = []
    for mk in sorted(by_month.keys(), reverse=True):
        entries = by_month[mk]
        dt_obj = dt.datetime.strptime(mk + "-01", "%Y-%m-%d")
        label = dt_obj.strftime("%B %Y")
        nat_items = [e for e in entries if e.get("editionType") != "telangana"]
        ts_items = [e for e in entries if e.get("editionType") == "telangana"]

        theme_groups: dict[tuple[str, str], list[str]] = defaultdict(list)
        for e in entries:
            theme_groups[(e.get("subject", "General"), e.get("paper", "Prelims"))].append(e["title"])

        top_themes = []
        for (theme, paper), titles in sorted(theme_groups.items(), key=lambda x: len(x[1]), reverse=True)[:6]:
            top_themes.append(
                {
                    "theme": theme,
                    "paper": paper,
                    "count": len(titles),
                    "highlights": titles[:4],
                }
            )

        vision_topics = [f"[{e['subject']}] {e['title']}" for e in nat_items[:6]]
        shine_topics = [f"[{e['subject']}] {e['title']}" for e in ts_items[:6]]

        months_out.append(
            {
                "monthKey": mk,
                "label": label,
                "nationalCount": len(nat_items),
                "telanganaCount": len(ts_items),
                "topThemes": top_themes,
                "visionIasTopics": vision_topics or ["Vision IAS National Polity, Economy & S&T monthly synthesis"],
                "shineIndiaTopics": shine_topics or ["Shine India Telangana Schemes, Policies & Governance monthly synthesis"],
            }
        )

    MONTHLY_ARCHIVE_PATH.write_text(
        json.dumps({"updatedAt": ist_now.isoformat(), "months": months_out}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    ist_now = dt.datetime.now(IST)
    ist_date = ist_now.strftime("%Y-%m-%d")
    ist_now_str = ist_now.strftime("%Y-%m-%d %H:%M IST")

    sources_checked = []
    scored_items: list[tuple[int, dict[str, Any]]] = []
    seen_titles: set[str] = set()

    for source_name, edition_type, url in RSS_SOURCES:
        try:
            raw_bytes = fetch_bytes(url)
            raw_items = parse_rss_items(source_name, edition_type, raw_bytes, limit=12)
            added = 0
            for raw in raw_items:
                norm_title = re.sub(r"\W+", "", raw["title"].lower())[:64]
                if norm_title in seen_titles:
                    continue
                seen_titles.add(norm_title)
                score, item = classify_item(raw, ist_date)
                scored_items.append((score, item))
                added += 1
            sources_checked.append({"name": source_name, "status": "ok", "count": added})
        except Exception as exc:
            print(f"[WARN] Feed failed {source_name}: {type(exc).__name__}: {exc}")
            sources_checked.append({"name": source_name, "status": "error", "count": 0})

    # Ensure balanced representation across National, Telangana, Editorial, Economy, Sci-Tech, PIB
    scored_items.sort(key=lambda x: x[0], reverse=True)
    buckets: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for _, item in scored_items:
        buckets[item["editionType"]].append(item)

    curated: list[dict[str, Any]] = []
    quotas = [("telangana", 10), ("editorial", 6), ("national", 6), ("economy", 5), ("scitech", 5), ("official", 4)]
    for ed, q in quotas:
        curated.extend(buckets[ed][:q])

    # Sort final feed cleanly with highest relevance mix
    if not curated:
        # Preserve previous feed if all feeds failed offline
        if DAILY_FEED_PATH.exists():
            print("[INFO] Network unavailable; preserving existing daily_feed.json")
            return

    ai_ok, ai_mcqs, ai_essay = try_gemini_enhancement(curated, ist_date)
    daily_mcqs = ai_mcqs if ai_ok else build_fallback_daily_mcqs(curated, ist_date)
    daily_essay = ai_essay if ai_essay else build_fallback_essay_prompt(curated, ist_date)
    official_portals = check_official_portals(ist_now_str)

    payload = {
        "generatedAt": ist_now.isoformat(),
        "istDate": ist_date,
        "aiEnhanced": ai_ok,
        "sourcesChecked": sources_checked,
        "officialPortals": official_portals,
        "items": curated,
        "dailyMcqs": daily_mcqs,
        "dailyEssayPrompt": daily_essay,
    }

    DAILY_FEED_PATH.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    update_monthly_archive(curated, ist_now)
    print(f"Updated {DAILY_FEED_PATH} with {len(curated)} curated articles and {len(daily_mcqs)} daily MCQs (AI={ai_ok}).")


if __name__ == "__main__":
    main()
