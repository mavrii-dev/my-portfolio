"""Markdown aware chunking for the knowledge base.

The chunker keeps the heading hierarchy of a document so that a retrieved
passage can be traced back to the section it came from, and it drops
comment-only or placeholder content so the assistant never answers with
template scaffolding.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path

HEADING_RE = re.compile(r"^(#{1,6})\s+(.*)$")
HTML_COMMENT_RE = re.compile(r"<!--.*?-->", re.DOTALL)
PLACEHOLDER_RE = re.compile(
    r"(todo\s*:|replace\s+this\s+file|lorem ipsum)", re.IGNORECASE
)

# Very small markdown vocabulary used to keep inline formatting intact when a
# section has to be split across chunks.
INLINE_SPLIT_RE = re.compile(r"(?<=[.!?。！？])\s+(?=\S)")


@dataclass
class Chunk:
    """A single retrievable passage."""

    text: str
    source: str
    heading: str
    index: int
    metadata: dict = field(default_factory=dict)


def strip_noise(text: str) -> str:
    """Remove HTML comments and collapse whitespace."""
    without_comments = HTML_COMMENT_RE.sub("", text)
    lines = [line.rstrip() for line in without_comments.splitlines()]
    return "\n".join(lines).strip()


def is_placeholder(text: str) -> bool:
    """True when a passage is only template scaffolding."""
    body = text.strip()
    if not body:
        return True
    if PLACEHOLDER_RE.search(body):
        return True
    # A heading on its own carries no information.
    without_headings = HEADING_RE.sub("", body).strip()
    return len(without_headings) < 12


def _split_long(text: str, max_chars: int, overlap: int) -> list[str]:
    """Split an oversized section on paragraph then sentence boundaries."""
    if len(text) <= max_chars:
        return [text]

    paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
    chunks: list[str] = []
    current = ""

    for paragraph in paragraphs:
        candidate = f"{current}\n\n{paragraph}" if current else paragraph
        if len(candidate) <= max_chars:
            current = candidate
            continue

        if current:
            chunks.append(current)

        if len(paragraph) <= max_chars:
            current = paragraph
            continue

        # The paragraph itself is too long: fall back to sentence splits.
        sentences = [s.strip() for s in INLINE_SPLIT_RE.split(paragraph) if s.strip()]
        buffer = ""
        for sentence in sentences:
            candidate = f"{buffer} {sentence}".strip() if buffer else sentence
            if len(candidate) <= max_chars:
                buffer = candidate
                continue
            if buffer:
                chunks.append(buffer)
            tail = buffer[-overlap:] if overlap and buffer else ""
            buffer = f"{tail} {sentence}".strip()
        if buffer:
            chunks.append(buffer)

    if current:
        chunks.append(current)

    return [chunk for chunk in chunks if chunk.strip()]


def chunk_markdown(text: str, source: str, max_chars: int, overlap: int) -> list[Chunk]:
    """Split a markdown document into heading-aware chunks."""
    cleaned = strip_noise(text)
    if not cleaned:
        return []

    sections: list[tuple[str, list[str]]] = []
    heading_stack: list[str] = []
    current_heading = "Overview"
    current_lines: list[str] = []

    for line in cleaned.splitlines():
        match = HEADING_RE.match(line.strip())
        if match:
            if any(part.strip() for part in current_lines):
                sections.append((current_heading, current_lines))
            level = len(match.group(1))
            title = match.group(2).strip()
            heading_stack = heading_stack[: level - 1]
            heading_stack.append(title)
            current_heading = " > ".join(heading_stack)
            current_lines = []
        else:
            current_lines.append(line)

    if any(part.strip() for part in current_lines):
        sections.append((current_heading, current_lines))

    chunks: list[Chunk] = []
    index = 0
    for heading, lines in sections:
        body = "\n".join(lines).strip()
        if not body:
            continue
        for piece in _split_long(body, max_chars, overlap):
            if is_placeholder(piece):
                continue
            chunks.append(
                Chunk(
                    text=piece,
                    source=source,
                    heading=heading,
                    index=index,
                    metadata={"source": source, "heading": heading},
                )
            )
            index += 1

    return chunks


def chunk_file(path: Path, root: Path, max_chars: int, overlap: int) -> list[Chunk]:
    """Chunk a single markdown file, using its path relative to `root`."""
    try:
        source = str(path.relative_to(root))
    except ValueError:
        source = path.name
    return chunk_markdown(
        path.read_text(encoding="utf-8"), source, max_chars, overlap
    )


def collect_markdown_files(directory: Path) -> list[Path]:
    """Return every content markdown file under `directory`, sorted."""
    if not directory.exists():
        return []
    return sorted(
        path
        for path in directory.rglob("*")
        if path.is_file()
        and path.suffix.lower() in {".md", ".markdown"}
        and path.name.lower() not in {"readme.md", "system_prompt.md"}
        and not any(part.startswith("_") for part in path.relative_to(directory).parts)
    )
