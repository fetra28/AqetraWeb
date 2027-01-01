---
title: 'ThesisLint v2.0: Academic Quality Inspector'
summary: 'An offline-first desktop application built with Python and PySide6 that checks the formatting of academic manuscripts (.docx and .pdf) using 14 standard rules and Indonesian morphological analysis.'
industry: 'Higher Education & Document Automation'
client: 'Aqetra Dev (Internal Product)'
coverAlt: 'Illustration of the architecture of the academic document inspection desktop application ThesisLint v2.0'
responsibilities:
  - 'Design of the Academic Writing Rule Engine'
  - 'PySide6 Desktop Interface & Profile Builder Development'
  - 'Integration of the Indonesian Stemmer & Audit Report Generator'
  - 'Windows Installer Packaging for Distribution'
challenge: 'Checking the format of undergraduate theses, graduate theses, and journal papers by hand takes a long time, and details are easily missed, such as chapter hierarchy, table and figure caption positions, italics for foreign words, and cross-references.'
approach: 'We built an offline-first desktop application with three scan depths (Quick, Normal, Over Analysis) and a custom profile manager, so the rules can be adjusted to the guidelines of each university.'
solution: 'ThesisLint scans Word (.docx) and PDF documents locally using 14 standard academic rules, an Indonesian Morphological Stemmer (PySastrawi), N-Gram-based foreign word checks, and cross-reference validation, then produces a structured report of its findings.'
architectureSummary: 'A standalone Python + PySide6 desktop application that processes documents locally through a parser pipeline, a modular rule engine, and a ReportLab report generator, without uploading the manuscript to an external server.'
outcomes:
  - 'Checks the format of academic manuscripts locally and keeps user documents private.'
  - 'Supports rule configuration for multiple universities through the Custom Profile Manager.'
  - 'Packaged as a Windows desktop installer ready for distribution.'
links:
  - label: 'GitHub repository'
    url: 'https://github.com/maa040424/ThesisLint'
---

ThesisLint is an internal product that automates format quality assurance for academic documents such as undergraduate theses, graduate theses, proposals, and journal papers.

Designed to work fully offline on the desktop, it helps students, supervisors, and quality assurance teams find formatting problems systematically before a manuscript is submitted.
