---
title: 'Digital Archive System with OCR & Document Classification'
summary: 'A web application for managing archives that reads scanned documents with OCR, suggests classification codes, and records archive verification, lending, and disposal.'
industry: 'Broadcasting & Archives'
client: 'Broadcasting Organization'
coverAlt: 'Illustration of the architecture and main modules of the Digital Archive System'
responsibilities:
  - 'Analysis of Archive Workflows & User Access Rights'
  - 'Laravel & React Web Application Development'
  - 'OCR & Document Classification Service Development'
  - 'Report Design & PDF Export'
challenge: 'Every archived document needs a classification code chosen from hundreds of options, then verification and tracking of its retention period. Done by hand, staff have to read each document and look up the right code.'
approach: 'We separated the web application (Laravel and React) from the OCR and classification service (Python). Documents are read in a background queue, so staff can keep working while a document is processed.'
solution: 'Staff upload a PDF or image, then the system extracts the text and suggests a classification code that can be accepted or rejected. The archive is then verified and grouped into files. The system also records lending, provides disposal reports and handover minutes, and keeps an activity history.'
architectureSummary: 'A Laravel 12 application with a React interface through Inertia.js, queue workers for background processing, and a separate FastAPI service. That service cleans images with OpenCV, reads the text with Tesseract, then predicts the classification group and code in stages using TF-IDF and Naive Bayes.'
outcomes:
  - 'Text from PDF and image documents is extracted automatically after upload.'
  - 'The classification model covers 415 codes in 19 groups and can be retrained from labeled archives.'
  - 'Verification, lending, disposal, and PDF reports are available in one system with Admin, Operator, and User roles.'
---

This system was developed as an undergraduate thesis project, with archive management at a broadcasting organization as the case study.

It covers the process from recording a document to its disposal. OCR and automatic classification help staff with the most time-consuming step: reading documents and choosing their codes.
