#!/usr/bin/env python3
"""Reading-path steps follow published articles, and a page can name its template."""

from __future__ import annotations

import unittest
from types import SimpleNamespace

from scripts.resolve_article_journey import (
    _path_position,
    _prev_next,
    _resolve_practical,
)


def _article(slug: str, **extra: object) -> SimpleNamespace:
    return SimpleNamespace(slug=slug, tags=[], **extra)


class ReadingPathTests(unittest.TestCase):
    def test_unpublished_slug_is_not_a_step(self) -> None:
        paths = {"AI Governance": ["roles", "draft-seat", "boundaries"]}
        by_slug = {
            "roles": _article("roles"),
            "boundaries": _article("boundaries"),
        }

        previous, nxt = _prev_next("roles", paths, by_slug)
        position = _path_position("boundaries", paths, {}, by_slug)

        self.assertIsNone(previous)
        self.assertEqual(nxt.slug, "boundaries")
        self.assertEqual(position["index"], 2)
        self.assertEqual(position["total"], 2)

    def test_practical_slug_beats_a_newer_shared_tag(self) -> None:
        page = _article(
            "what-a-context-architect-owns",
            practical_slug="governance-raci-worksheet",
        )
        worksheet = _article("governance-raci-worksheet")
        newer = _article("mcp-server-selection-worksheet")
        by_slug = {worksheet.slug: worksheet, newer.slug: newer}

        chosen = _resolve_practical(page, {"governance": [newer, worksheet]}, by_slug)

        self.assertEqual(chosen.slug, "governance-raci-worksheet")


if __name__ == "__main__":
    unittest.main()
