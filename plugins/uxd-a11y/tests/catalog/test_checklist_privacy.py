#!/usr/bin/env python3
"""Validate the checklist. Run with Python 3; no dependencies or network."""
import json
from pathlib import Path
import re
import unittest
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
CATALOG = ROOT / 'references/checklist.json'


class PublicChecklist(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = json.loads(CATALOG.read_text())
        cls.items = cls.catalog['items']

    def test_schema_and_sources(self):
        self.assertEqual(self.catalog['schema_version'], 4)
        self.assertEqual(set(self.catalog['sources']), {'company', 'a11y-project'})
        self.assertEqual(set(self.catalog['sources']['company']), {'title', 'basis'})
        self.assertEqual(set(self.catalog), {'schema_version', 'title', 'attribution', 'sources', 'merge_policy', 'roles', 'items'})
        self.assertEqual(set(self.catalog['roles']), {'designer', 'developer', 'content writer', 'QE'})
        occurrences = []
        for item in self.items:
            adapted = any(s['source'] == 'a11y-project' for s in item['sources'])
            fields = {'id', 'text', 'suggested_roles', 'sources'}
            if adapted:
                fields |= {'classification', 'wcag', 'caveat'}
            self.assertEqual(set(item), fields)
            self.assertIsInstance(item['text'], str)
            self.assertTrue(item['text'].strip())
            self.assertTrue(item['sources'])
            self.assertTrue(item['suggested_roles'])
            self.assertLessEqual(set(item['suggested_roles']), set(self.catalog['roles']))
            for source in item['sources']:
                fields = {'id', 'source', 'workflow', 'section', 'source_state', 'resources'}
                if source['source'] == 'a11y-project':
                    fields |= {'source_keys', 'adapted'}
                self.assertEqual(set(source), fields)
                self.assertIn(source['source'], self.catalog['sources'])
                self.assertRegex(source['id'], r'^SRC-\d{3,}$')
                self.assertIn(source['source_state'], {'unmarked', 'archived', 'wip', 'reference-only'})
                occurrences.append(source['id'])
        self.assertEqual(len(occurrences), len(set(occurrences)))

    def test_catalog_inventory(self):
        # Update these totals when intentionally adding or removing checks.
        self.assertEqual(len(self.items), 183)
        self.assertEqual(sum(len(item['sources']) for item in self.items), 312)
        company = [i for i in self.items if any(s['source'] == 'company' for s in i['sources'])]
        self.assertEqual(len(company), 146)
        self.assertEqual(sum(len(i['sources']) for i in company), 275)

    def test_adaptations_and_license(self):
        metadata = self.catalog['sources']['a11y-project']
        self.assertEqual(set(metadata), {'title', 'url', 'revision', 'license', 'license_file', 'notice_file', 'basis'})
        self.assertEqual(metadata['license'], 'Apache-2.0')
        self.assertRegex(metadata['revision'], r'^[0-9a-f]{40}$')
        for field in ('license_file', 'notice_file'):
            path = (ROOT / 'references' / metadata[field]).resolve()
            self.assertEqual(path.parent, (ROOT / 'references').resolve())
            self.assertTrue(path.is_file())
        license_text = (ROOT / 'references' / metadata['license_file']).read_text()
        self.assertIn('Apache License', license_text)
        self.assertIn('END OF TERMS AND CONDITIONS', license_text)
        notice = (ROOT / 'references' / metadata['notice_file']).read_text()
        self.assertIn(self.catalog['attribution'], notice)
        self.assertIn(metadata['revision'], notice)
        self.assertIn('Modification notice:', notice)
        adapted = [i for i in self.items if any(s['source'] == 'a11y-project' for s in i['sources'])]
        self.assertEqual({i['id'] for i in adapted}, {f'CHK-{n}' for n in range(293, 330)})
        sections = set()
        for item in adapted:
            self.assertIn(item['classification'], {'practice', 'WCAG-related'})
            self.assertEqual(bool(item['wcag']), item['classification'] == 'WCAG-related')
            self.assertTrue(item['caveat'].strip())
            for criterion in item['wcag']:
                self.assertEqual(set(criterion), {'criterion', 'level'})
                self.assertRegex(criterion['criterion'], r'^\d\.\d\.\d+$')
                self.assertNotEqual(criterion['criterion'], '4.1.1')
                self.assertIn(criterion['level'], {'A', 'AA', 'AAA'})
            for source in item['sources']:
                self.assertIs(source['adapted'], True)
                self.assertEqual(source['workflow'], 'Accessibility baseline')
                self.assertEqual(source['source_state'], 'unmarked')
                self.assertTrue(source['source_keys'])
                self.assertEqual(len(source['source_keys']), len(set(source['source_keys'])))
                for key in source['source_keys']:
                    self.assertRegex(key, r'^[a-z][a-z0-9-]+$')
                sections.add(source['section'])
        self.assertEqual(sections, {'Forms and recovery', 'Navigation and structure',
            'Images and content', 'Visual resilience and input', 'Media and timing'})

    def test_identity_and_retained_duplicates(self):
        by_id = {item['id']: item for item in self.items}
        self.assertEqual(len(by_id), len(self.items))
        self.assertEqual(len({i['text'] for i in self.items}), len(self.items))
        for item in self.items:
            self.assertRegex(item['id'], r'^CHK-\d{3,}$')
        self.assertEqual(by_id['CHK-132']['text'], 'Headlines are sentence case')
        self.assertEqual(by_id['CHK-172']['text'], 'Headlines are sentence case.')
        self.assertGreater(len(by_id['CHK-132']['sources']), 1)

    def test_no_contacts_private_links_or_operational_identifiers(self):
        text = CATALOG.read_text()
        patterns = [
            r'[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}',
            r'(?:docs|drive)\.google\.com|gdrive|workfront|usersnap',
            r'\b(?:tactic|offer|trial|node)[ -]?ids?\b|intcmp|percmp',
            r'\b(?:drupal|linkit|tyrion|rhsc|webdms|beacss|hubspot)\b',
            r'\b(?:vpn|sso)\b|\bS3\b|gitlab|Adobe Target|Applied AI|\bBXD\b',
            r'\b(?=[A-Za-z0-9]{15,18}\b)(?=[A-Za-z0-9]*[0-9])[A-Za-z0-9]+\b',
            r'\.cee\.|\.corp\b|\.internal\b|/Users/|/home/',
            r'-----BEGIN .*PRIVATE KEY|AKIA[A-Z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20,}',
        ]
        for pattern in patterns:
            # Report the rule, never the matched private value.
            self.assertIsNone(re.search(pattern, text, re.I), f'Privacy rule matched: {pattern}')
        for item in self.items:
            for source in item['sources']:
                for url in source['resources']:
                    parsed = urlparse(url)
                    self.assertEqual(parsed.scheme, 'https')
                    self.assertIn(parsed.hostname, {'ux.redhat.com', 'www.w3.org', 'w3.org',
                        'developer.mozilla.org', 'caniuse.com', 'apastyle.apa.org',
                        'www.scribbr.com', 'www.browserstack.com', 'www.a11yproject.com'})


if __name__ == '__main__':
    unittest.main()
