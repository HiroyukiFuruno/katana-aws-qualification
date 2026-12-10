#!/usr/bin/env python3
"""AWS の公式 RSS を取得し、発表の履歴に追記する。"""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import timezone
from email.utils import parsedate_to_datetime
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from urllib.request import urlopen
import xml.etree.ElementTree as ET

AWS = "https://aws.amazon.com"
FEED = "/about-aws/whats-new/recent/feed/"
LOCALES = {
    "en": "", "ja": "jp", "de": "de", "es": "es", "fr": "fr", "it": "it",
    "ko": "ko", "pt": "pt", "zh-CN": "cn", "zh-TW": "tw",
}
HISTORY = Path(__file__).resolve().parent.parent / "src/announcements/aws-announcement-history.json"
ARTICLE = re.compile(r"/about-aws/whats-new/\d{4}/\d{2}/(?:\d{2}/)?[a-z0-9-]+/?", re.I)


BLOG_FEEDS = {
    "ja": "/jp/blogs/news/category/aws-training-and-certification/feed/",
    "en": "/blogs/training-and-certification/feed/",
}
BLOG_ARTICLE = re.compile(r"/(?:jp/blogs/news|blogs/training-and-certification)/[a-z0-9-]+/?", re.I)


def read_feed(url_path, prefix="", blog=False):
    with urlopen(AWS + url_path, timeout=15) as response:
        document = ET.parse(response)
    for item in document.findall("./channel/item"):
        url = urlsplit(item.findtext("link", ""))
        path = url.path.removeprefix(f"/{prefix}") if prefix and not blog else url.path
        title = item.findtext("title", "").strip()
        date = item.findtext("pubDate", "")
        if url.scheme == "https" and url.netloc == "aws.amazon.com" and (BLOG_ARTICLE if blog else ARTICLE).fullmatch(path) and title and date:
            published = parsedate_to_datetime(date).astimezone(timezone.utc).isoformat().replace("+00:00", "Z")
            yield path.rstrip("/") + "/", title, published


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--history", type=Path, default=HISTORY)
    args = parser.parse_args()
    entries = json.loads(args.history.read_text())
    by_path = {entry["path"].rstrip("/") + "/": entry for entry in entries}
    original_count = len(entries)
    sources = [(locale, f"{'/' + prefix if prefix else ''}{FEED}", prefix, False)
               for locale, prefix in LOCALES.items()]
    sources += [(locale, path, "", True) for locale, path in BLOG_FEEDS.items()]
    with ThreadPoolExecutor(max_workers=5) as pool:
        feeds = list(pool.map(lambda source: list(read_feed(*source[1:])), sources))
    for (locale, _, _, blog), feed in zip(sources, feeds, strict=True):
        for path, title, published in feed:
            if (locale == "en" or blog) and path not in by_path:
                entry = {"path": path, "publishedAt": published, "titles": {locale: title}}
                by_path[path] = entry
                entries.append(entry)
            elif path in by_path:
                by_path[path]["titles"].setdefault(locale, title)
    for entry in entries:
        assessment = entry.get("assessment")
        if assessment is None:
            continue
        weights = {"learning": 7, "impact": 6, "reach": 4, "action": 3}
        if weights.keys() != assessment.keys() or any(type(value) is not int or not 0 <= value <= 5 for value in assessment.values()):
            parser.error(f"採点は4軸をそれぞれ0〜5の整数で指定してください: {entry['path']}")
        score = sum(assessment[key] * weight for key, weight in weights.items())
        if score >= 75 and not LOCALES.keys() <= entry["titles"].keys():
            parser.error(f"ピックアップの翻訳が不足しています: {entry['path']}")
    updated = args.history.with_suffix(".json.tmp")
    updated.write_text(json.dumps(entries, ensure_ascii=False, indent=2) + "\n")
    updated.replace(args.history)
    print(f"新規 {len(entries) - original_count} 件、履歴 {len(entries)} 件")


if __name__ == "__main__":
    main()
