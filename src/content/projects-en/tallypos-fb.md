---
title: 'TallyPOS: Offline-First Point of Sale for F&B'
summary: 'A Flutter Point of Sale (POS) application that works 100% offline using SQLite, with separate Cashier and Admin roles, margin tracking, and daily PDF reports.'
industry: 'Food & Beverage (F&B) / Small Business'
client: 'Beverage & F&B Business'
coverAlt: 'Illustration of the architecture and main modules of the offline-first point of sale application TallyPOS'
responsibilities:
  - 'Analysis of Cashier Transactions & F&B Menu Management'
  - 'Adaptive Interface Design for Phones and Tablets'
  - 'Offline-First Application Development with SQLite'
  - 'Dual-Role Access Rights and PDF Report Export'
challenge: 'F&B outlets with unstable internet often have trouble using a cloud-based cashier, while manual records make it hard to monitor profit margins and control access between roles.'
approach: 'We designed the application to be fully offline-first on local SQLite, separated the Cashier and Admin modes for operational security, and adapted the screen layout to be comfortable on both phones and tablets.'
solution: 'TallyPOS supports fast transactions with variants and toppings, special notes per item, automatic margin percentages calculated from cost and selling price, sales summary charts, and daily transaction reports in PDF format.'
architectureSummary: 'A cross-device Flutter client application with local SQLite storage, state management using Provider, and integrated modules for PDF generation and receipt printing, with no dependency on an external server.'
outcomes:
  - 'Daily transactions run fully offline without being held up by the internet connection.'
  - 'Separate Cashier and Admin roles protect menu changes and financial reports.'
  - 'Daily transaction reports and best-selling product analysis can be exported directly to PDF.'
links:
  - label: 'GitHub repository'
    url: 'https://github.com/maa040424/ssc'
---

We built TallyPOS for the daily operations of small food and beverage outlets that need fast transaction entry together with well-organized management controls.

All transaction data, menus, topping variants, and margin calculations are managed locally on the device, so the outlet keeps running wherever it is.
