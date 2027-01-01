---
title: 'Crystal Guava Cultivation Monitoring System'
summary: 'A web platform for monitoring crystal guava cultivation sensor data, connected to a Python analytics service and a Docker-based PDF report generator.'
industry: 'Agriculture & Environmental Monitoring'
client: 'Agricultural Cultivation Unit'
coverAlt: 'Illustration of the architecture and main modules of the Crystal Guava Cultivation Monitoring System'
responsibilities:
  - 'System Analysis & Sensor Data Flow Design'
  - 'Laravel Web Application & Dashboard Development'
  - 'Integration of the Python Analytics Service & PDF Report Generator'
  - 'Docker Configuration for VPS Deployment'
challenge: 'Monitoring cultivation conditions by hand made it difficult to record environmental trends consistently and slowed down the periodic recaps used for field evaluation.'
approach: 'We separated the operational web application (Laravel 12) from the data processing and machine learning service (Python) in Docker containers, so each component is easy to manage, test, and deploy to a VPS.'
solution: 'The system provides structured sensor data recording through the SensorData model, a web monitoring dashboard, a Python analytics service in the ml directory, and a script that generates PDF recaps automatically for documentation.'
architectureSummary: 'A multi-service architecture on Docker Compose that combines a Laravel 12 web server, a relational database, and a separate Python service for analytical evaluation and PDF recap export.'
outcomes:
  - 'Sensor data is stored centrally and can be monitored through a web interface.'
  - 'The web and Python analytics services are packaged in a Docker configuration that simplifies VPS deployment.'
  - 'Recap reports are generated automatically in PDF format.'
links:
  - label: 'GitHub repository'
    url: 'https://github.com/maa040424/jambu-monitoring'
---

We developed this project to connect environmental sensor records from crystal guava cultivation with web-based monitoring and automated analytical evaluation.

By combining a Laravel web application, a Python processing service, and a Docker configuration, the management team can monitor historical data and produce periodic recaps without repeated manual processing.
