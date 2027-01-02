"""
MkDocs hook: builds the room and loot tables of a heist from docs/data/<name>.json,
so that the JSON file is the only place to maintain (the floor plans read it too,
see docs/javascripts/floor-plan.js).

Placeholders in a page (one per line):

    <!-- floor-plan: hotel required -->    required loot and weight
    <!-- floor-plan: hotel levels -->      levels overview with totals and what is still missing
    <!-- floor-plan: hotel rooms 0 -->     room table of level 0
    <!-- floor-plan: hotel loot 002 -->    item list of room 002 with total

Rooms belong to the level given by the first character of their id ("102" -> "1", "1-bath" -> "1").
"""
import json
import os
import re

PLACEHOLDER = re.compile(r"^<!-- floor-plan: ([\w-]+) (required|levels|rooms|loot)(?: ([\w-]+))? -->$", re.M)

TEXT = {
    "de": {
        "value": "Wert", "required_loot": "Benötigte Beute", "required_weight": "Benötigtes Gewicht", "possible_loot": "Mögliche Beute",
        "level": "Ebene", "loot": "Beute", "security": "Sicherheit",
        "no": "Nr.", "room": "Raum", "position": "Lage", "weight": "Gewicht", "total": "Summe",
        "so_far": "bisher", "nothing": "bisher keine", "open": "{} Räume offen", "open_one": "1 Raum offen",
        "found": "Bisher gefunden", "found_all": "Beute insgesamt", "missing": "Es fehlen noch", "reached": "Beute und Gewicht sind erreicht.",
        "too_much": "Das ist mehr als die mögliche Beute ({}) – mindestens ein Wert stimmt noch nicht.",
    },
    "en": {
        "value": "Value", "required_loot": "Required loot", "required_weight": "Required weight", "possible_loot": "Possible loot",
        "level": "Level", "loot": "Loot", "security": "Security",
        "no": "No.", "room": "Room", "position": "Position", "weight": "Weight", "total": "Total",
        "so_far": "so far", "nothing": "none so far", "open": "{} rooms still open", "open_one": "1 room still open",
        "found": "Found so far", "found_all": "Total loot", "missing": "Still missing", "reached": "Loot and weight are reached.",
        "too_much": "That is more than the possible loot ({}) – at least one value is still wrong.",
    },
}


def page_lang(page, config):
    if page.file.src_uri.endswith(".en.md"):
        return "en"
    language = str(config["theme"].get("language") or "de")
    return "en" if language.startswith("en") else "de"


def localized(value, lang):
    if not value:
        return ""
    if isinstance(value, str):
        return value
    return value.get(lang) or value.get("de") or value.get("en") or ""


def money(value, lang):
    return f"${value}" if lang == "en" else f"{value} $"


def weight(grams, lang):
    if grams < 1000:
        return f"{grams} g"
    kg = f"{round(grams / 100) / 10:g}"
    return (kg if lang == "en" else kg.replace(".", ",")) + " kg"


def level_of(room_id):
    return room_id[0]


def loot_totals(rooms):
    items = [item for room in rooms if room.get("loot") for item in room["loot"]]
    return sum(i.get("value", 0) for i in items), sum(i.get("weight", 0) for i in items)


def loot_cell(room, lang):
    loot = room.get("loot")
    if loot is None:
        return "?"
    if not loot:
        return "–"
    counts = {}
    for item in loot:
        name = localized(item["name"], lang)
        counts[name] = counts.get(name, 0) + 1
    names = "; ".join((f"{n}× {name}" if n > 1 else name) for name, n in counts.items())
    value, grams = loot_totals([room])
    return f"{names}, {weight(grams, lang)}, {money(value, lang)}"


def open_text(count, t):
    return t["open_one"] if count == 1 else t["open"].format(count)


def table_required(data, lang, t):
    required = data["required"]
    lines = [
        f"| {t['value']} | |",
        "| --- | ---: |",
        f"| {t['required_loot']} | {money(required['value'], lang)} |",
        f"| {t['required_weight']} | {weight(required['weight'], lang)} |",
    ]
    if "possible" in data:
        lines.append(f"| {t['possible_loot']} | {money(data['possible'], lang)} |")
    return "\n".join(lines)


def table_levels(data, lang, t):
    rooms = data["rooms"]
    lines = [f"| {t['level']} | {t['loot']} | {t['security']} |", "| --- | --- | --- |"]
    for level in data["levels"]:
        ids = [rid for rid in rooms if level_of(rid) == level["id"]]
        name = localized(level["name"], lang)
        cell = ""
        if ids:
            name = f"[{name}](#{level['anchor']})"
            open_count = sum(1 for rid in ids if rooms[rid].get("loot") is None)
            with_loot = [rid for rid in ids if rooms[rid].get("loot")]
            value, grams = loot_totals([rooms[rid] for rid in ids])
            if with_loot:
                cell = f"{money(value, lang)} / {weight(grams, lang)} ({', '.join(with_loot)})"
                if open_count:
                    cell = f"{t['so_far']} {cell}"
            elif open_count:
                cell = t["nothing"]
            else:
                cell = "–"
            if open_count:
                cell += f" · {open_text(open_count, t)}"
        lines.append(f"| {name} | {cell} | {localized(level.get('security'), lang)} |")

    value, grams = loot_totals(rooms.values())
    required = data["required"]
    complete = all(room.get("loot") is not None for room in rooms.values())
    summary = f"**{t['found_all'] if complete else t['found']}:** {money(value, lang)} / {weight(grams, lang)}"
    missing_value = max(required["value"] - value, 0)
    missing_weight = max(required["weight"] - grams, 0)
    if missing_value or missing_weight:
        summary += f" · **{t['missing']}:** {money(missing_value, lang)} / {weight(missing_weight, lang)}"
    else:
        summary += f" · {t['reached']}"
    if "possible" in data and value > data["possible"]:
        summary += '\n\n!!! warning ""\n    ' + t["too_much"].format(money(data["possible"], lang))
    return "\n".join(lines) + "\n\n" + summary


def table_rooms(data, level_id, lang, t):
    lines = [f"| {t['no']} | {t['room']} | {t['position']} | {t['loot']} |", "| --- | --- | --- | --- |"]
    for rid, room in data["rooms"].items():
        if level_of(rid) != level_id:
            continue
        number = rid if rid.isdigit() else "–"
        lines.append(f"| {number} | {localized(room['name'], lang)} | {localized(room.get('position'), lang)} | {loot_cell(room, lang)} |")
    return "\n".join(lines)


def table_loot(data, room_id, lang, t):
    room = data["rooms"][room_id]
    lines = [f"| {t['loot']} | {t['weight']} | {t['value']} |", "| --- | ---: | ---: |"]
    for item in room.get("loot") or []:
        lines.append(f"| {localized(item['name'], lang)} | {weight(item['weight'], lang)} | {money(item['value'], lang)} |")
    value, grams = loot_totals([room])
    lines.append(f"| **{t['total']}** | **{weight(grams, lang)}** | **{money(value, lang)}** |")
    return "\n".join(lines)


def on_page_markdown(markdown, page, config, files):
    if "<!-- floor-plan:" not in markdown:
        return markdown
    lang = page_lang(page, config)
    t = TEXT[lang]
    cache = {}

    def load(name):
        if name not in cache:
            path = os.path.join(config["docs_dir"], "data", name + ".json")
            with open(path, encoding="utf-8") as f:
                cache[name] = json.load(f)
        return cache[name]

    def replace(match):
        name, kind, arg = match.groups()
        data = load(name)
        if kind == "required":
            return table_required(data, lang, t)
        if kind == "levels":
            return table_levels(data, lang, t)
        if kind == "rooms":
            return table_rooms(data, arg, lang, t)
        return table_loot(data, arg, lang, t)

    return PLACEHOLDER.sub(replace, markdown)
