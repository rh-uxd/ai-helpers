#!/usr/bin/env python3
"""Validate the company checklist and, optionally, retained content against its source.

Python 3 standard library only. Run directly from any working directory.
Set CHECKLIST_SOURCE_DIR to a directory containing the original supplied workbook
for retained text, resource, hyperlink and coverage checks after privacy redactions. No files are written.
"""
import hashlib
import json
import os
from pathlib import Path
import posixpath
import re
import unittest
import xml.etree.ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
CATALOG = ROOT / 'plugins/uxd-a11y/references/checklist.json'
NS = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'


def workbook_cells(path):
    """Independently extract authored text and links (including HYPERLINK formulas)."""
    result = {}
    with ZipFile(path) as book:
        strings = [''.join(t.text or '' for t in node.findall('.//s:t', NS))
                   for node in ET.fromstring(book.read('xl/sharedStrings.xml')).findall('s:si', NS)]
        rels = {r.attrib['Id']: r.attrib['Target']
                for r in ET.fromstring(book.read('xl/_rels/workbook.xml.rels'))}
        sheets = ET.fromstring(book.read('xl/workbook.xml')).findall('s:sheets/s:sheet', NS)
        for sheet in sheets:
            path = posixpath.normpath('xl/' + rels[sheet.attrib['{' + REL + '}id']])
            tree = ET.fromstring(book.read(path))
            rel_path = posixpath.join(posixpath.dirname(path), '_rels', posixpath.basename(path) + '.rels')
            targets = ({r.attrib['Id']: r.attrib['Target'] for r in ET.fromstring(book.read(rel_path))}
                       if rel_path in book.namelist() else {})
            links = {h.attrib['ref']: targets.get(h.get('{' + REL + '}id'), h.get('location'))
                     for h in tree.findall('.//s:hyperlink', NS)}
            cells = {}
            for cell in tree.findall('.//s:sheetData/s:row/s:c', NS):
                kind = cell.get('t')
                if kind not in ('s', 'str', 'inlineStr'):
                    continue
                value = cell.findtext('s:v', default='', namespaces=NS)
                if kind == 's':
                    value = strings[int(value)] if value else ''
                elif kind == 'inlineStr':
                    value = ''.join(t.text or '' for t in cell.findall('.//s:t', NS))
                if not value:
                    continue
                addr = cell.attrib['r']
                data = {'text': value}
                link = links.get(addr)
                formula = cell.findtext('s:f', default='', namespaces=NS)
                match = re.match(r'HYPERLINK\("((?:[^"]|"")+)"', formula)
                if match:
                    link = match.group(1).replace('""', '"')
                if link:
                    data['link'] = link
                cells[addr] = data
            result[sheet.attrib['name']] = cells
    return result


class ChecklistCatalog(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = json.loads(CATALOG.read_text())
        cls.items = cls.catalog['items']
        cls.occurrences = {s['id']: (item, s) for item in cls.items for s in item['sources']}

    def test_identity_and_exact_deduplication(self):
        self.assertEqual(len(self.items), len({i['id'] for i in self.items}))
        self.assertEqual(len(self.items), len({i['text'] for i in self.items}))
        self.assertEqual(len(self.occurrences), sum(len(i['sources']) for i in self.items))
        for item in self.items:
            self.assertRegex(item['id'], r'^CHK-[0-9]{3,}$')
            self.assertNotIn(item['id'], self.occurrences)
            self.assertTrue(item['text'])
            self.assertTrue(item['suggested_roles'])
            self.assertLessEqual(set(item['suggested_roles']), set(self.catalog['roles']))
            for source in item['sources']:
                self.assertIn(source['source'], self.catalog['sources'])

    def test_all_four_roles_and_company_only_inventory(self):
        self.assertEqual(set(self.catalog['roles']), {'designer', 'developer', 'content writer', 'QE'})
        self.assertEqual(set(self.catalog['sources']), {'company'})
        self.assertEqual(len(self.items), 202)
        self.assertEqual(len(self.occurrences), 347)
        self.assertEqual({i['id'] for i in self.items}, {f'CHK-{n:03}' for n in range(91, 293)})
        for _, source in self.occurrences.values():
            self.assertEqual(source['source'], 'company')
            self.assertRegex(source['id'], r'^W-[0-9]+-[A-Z]+[0-9]+$')

    def test_company_inventory_and_legacy_provenance(self):
        sheets = self.catalog['company_sheet_inventory']
        self.assertEqual(len(sheets), 21)
        for sheet in sheets:
            if sheet['name'] == 'People':
                self.assertNotIn('context', sheet)
                continue
            listed = set(sheet['checklist_cells'])
            found = {s['cell'] for _, s in self.occurrences.values()
                     if s['source'] == 'company' and s['sheet'] == sheet['name']}
            self.assertEqual(listed, found)
            self.assertFalse(listed & {c['cell'] for c in sheet['context']})
            for _, s in self.occurrences.values():
                if s.get('sheet') == sheet['name']:
                    self.assertEqual(s['source_state'], sheet['source_state'])

    def test_exact_and_near_duplicates_keep_distinct_provenance(self):
        a, _ = self.occurrences['W-15-A11']
        b, _ = self.occurrences['W-19-A13']
        c, _ = self.occurrences['W-18-A8']
        self.assertEqual(a['id'], b['id'])
        self.assertNotEqual(a['id'], c['id'])
        self.assertEqual(a['text'], 'Headlines are sentence case')
        self.assertEqual(c['text'], 'Headlines are sentence case.')

    def assert_retained_text(self, retained, original):
        # Only documented privacy markers may replace original text.
        pattern = re.escape(retained)
        pattern = pattern.replace(re.escape('[private URL removed]'), r'https?://\S+')
        pattern = pattern.replace(re.escape('[internal domain removed]'), r'[^\s/]+')
        self.assertIsNotNone(re.fullmatch(pattern, original))

    def test_source_fidelity_when_originals_available(self):
        folder = os.environ.get('CHECKLIST_SOURCE_DIR')
        if not folder:
            self.skipTest('Set CHECKLIST_SOURCE_DIR for original-file fidelity verification')
        paths = {key: Path(folder) / source['file_name'] for key, source in self.catalog['sources'].items()}
        for key, path in paths.items():
            self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), self.catalog['sources'][key]['sha256'])
        cells = workbook_cells(paths['company'])
        represented = {name: set() for name in cells}
        for item, source in self.occurrences.values():
            original = cells[source['sheet']][source['cell']]
            self.assert_retained_text(item['text'], original['text'])
            # Removed private links need not be reproduced. Retained links must match.
            resources = source.get('resources', [])
            self.assertTrue(set(resources) <= ({original['link']} if 'link' in original else set()))
            represented[source['sheet']].add(source['cell'])
        for sheet in self.catalog['company_sheet_inventory']:
            if sheet['name'] == 'People':
                continue
            for cell in sheet['context']:
                original = cells[sheet['name']][cell['cell']]
                self.assert_retained_text(cell['text'], original['text'])
                if 'link' in cell:
                    self.assertEqual(cell['link'], original.get('link'))
                represented[sheet['name']].add(cell['cell'])
            self.assertEqual(represented[sheet['name']], set(cells[sheet['name']]))


if __name__ == '__main__':
    unittest.main()
