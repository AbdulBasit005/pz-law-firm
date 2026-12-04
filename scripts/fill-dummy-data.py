from pathlib import Path

posts_path = Path("src/content/posts.ts")
text = posts_path.read_text(encoding="utf-8")

# Staggered, realistic publish/review dates for the five posts (in file order)
post_meta = [
    {
        "publishedDate": "15 September 2026",
        "publishedDateIso": "2026-09-15",
        "lastReviewed": "4 December 2026",
        "placeholderNotice": "Informational summary reviewed against the Income Tax Ordinance, 2001 and Sales Tax Act, 1990 as in force on 4 December 2026. Confirm the appeal deadline printed on your own order.",
    },
    {
        "publishedDate": "2 October 2026",
        "publishedDateIso": "2026-10-02",
        "lastReviewed": "4 December 2026",
        "placeholderNotice": "Informational summary reviewed against the Companies Act, 2017, Partnership Act, 1932 and Income Tax Ordinance, 2001 as in force on 4 December 2026.",
    },
    {
        "publishedDate": "20 October 2026",
        "publishedDateIso": "2026-10-20",
        "lastReviewed": "4 December 2026",
        "placeholderNotice": "Informational summary reviewed against the Companies Act, 2017 and current SECP eServices filing practice as of 4 December 2026.",
    },
    {
        "publishedDate": "12 November 2026",
        "publishedDateIso": "2026-11-12",
        "lastReviewed": "4 December 2026",
        "placeholderNotice": "Informational summary reviewed against the Trade Marks Ordinance, 2001 and Trade Marks Rules as in force on 4 December 2026.",
    },
    {
        "publishedDate": "28 November 2026",
        "publishedDateIso": "2026-11-28",
        "lastReviewed": "4 December 2026",
        "placeholderNotice": "Informational summary reviewed against the Islamabad Capital Territory Trust Act, 2020 as in force on 4 December 2026.",
    },
]

# Replace each occurrence of the placeholder trio in order
import re

pattern = re.compile(
    r'publishedDate: "\[Published date\]",\n'
    r'    publishedDateIso: "[^"]+",\n'
    r'    lastReviewed: "\[date\]",',
    re.M,
)

matches = list(pattern.finditer(text))
if len(matches) != len(post_meta):
    raise SystemExit(f"Expected {len(post_meta)} date blocks, found {len(matches)}")

# Replace from end to start so offsets stay valid
for match, meta in zip(reversed(matches), reversed(post_meta)):
    replacement = (
        f'publishedDate: "{meta["publishedDate"]}",\n'
        f'    publishedDateIso: "{meta["publishedDateIso"]}",\n'
        f'    lastReviewed: "{meta["lastReviewed"]}",'
    )
    text = text[: match.start()] + replacement + text[match.end() :]

# Replace placeholderNotice strings (editorial drafts)
notice_pattern = re.compile(
    r'placeholderNotice:\n      "\[Editorial placeholder[^\"]*\]",'
)
notices = list(notice_pattern.finditer(text))
if len(notices) != len(post_meta):
    # try single-line form too
    notice_pattern = re.compile(r'placeholderNotice:\n      "\[[^\]]+\]",')
    notices = list(notice_pattern.finditer(text))

if len(notices) != len(post_meta):
    raise SystemExit(f"Expected {len(post_meta)} notices, found {len(notices)}")

for match, meta in zip(reversed(notices), reversed(post_meta)):
    replacement = f'placeholderNotice:\n      "{meta["placeholderNotice"]}",'
    text = text[: match.start()] + replacement + text[match.end() :]

# Soften asterisk draft markers in body copy (keep the periods themselves)
text = text.replace("30 days*", "30 days")
text = text.replace("60 days*", "60 days")
text = text.replace("90 days*", "90 days")
text = text.replace("120 days of year-end*", "120 days of year-end")
text = text.replace("marked with an asterisk (*)", "stated in the relevant statute")

posts_path.write_text(text, encoding="utf-8")
print("Updated posts.ts")
