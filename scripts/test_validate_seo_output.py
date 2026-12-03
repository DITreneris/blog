#!/usr/bin/env python3
"""Archived drafts need their own redirect. A longer slug must not satisfy a shorter one."""

from __future__ import annotations

import unittest

from scripts.validate_seo_output import (
    _archived_draft_slugs,
    _check_draft_redirects,
    _redirect_covers_slug,
)


class DraftRedirectTests(unittest.TestCase):
    def test_prefix_of_another_slug_does_not_count(self) -> None:
        sources = ["/articles/ai-bot-for-research-scraping/"]
        self.assertFalse(_redirect_covers_slug(sources, "ai-bot"))
        self.assertTrue(_redirect_covers_slug(sources, "ai-bot-for-research-scraping"))

    def test_published_playbook_is_not_an_archived_draft(self) -> None:
        archived = _archived_draft_slugs()
        self.assertNotIn("what-a-context-architect-owns", archived)
        self.assertIn("prompt-anatomy-workflow-basics", archived)
        self.assertEqual(_check_draft_redirects(archived), [])


if __name__ == "__main__":
    unittest.main()
