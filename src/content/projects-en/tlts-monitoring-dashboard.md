---
title: 'TLTS Dashboard: Real-Time Tower Light Monitoring Prototype'
summary: 'A prototype dashboard for monitoring Tower Light (TLTS) units in real time, using Flask, Socket.IO, and serial communication to track the Hour Meter (HM) and fuel level.'
industry: 'Field Operations & Industrial Support Equipment'
client: 'Aqetra Dev (R&D Prototype)'
coverAlt: 'Illustration of the architecture of the real-time Tower Light monitoring dashboard prototype'
responsibilities:
  - 'Prototype Design for Reading Serial Data'
  - 'Flask & Socket.IO Real-Time Server Development'
  - 'HM and Fuel Level Monitoring Dashboard Development'
challenge: 'Monitoring working hours (Hour Meter) and fuel availability on field lighting units by hand requires regular checks across scattered locations.'
approach: 'We built an integration prototype that goes directly from the serial communication of the device to a Flask server, which pushes data updates to the web interface in real time through Socket.IO.'
solution: 'The dashboard shows unit status live without reloading the page, including Hour Meter (HM) tracking in the local number format and a fuel level indicator that adapts to desktop and mobile screens.'
architectureSummary: 'A Python Flask service reads the data stream through PySerial, processes the telemetry parameters, and broadcasts them to client browsers in real time over WebSocket (Socket.IO).'
outcomes:
  - 'Proves the end-to-end integration flow from serial communication to a real-time web dashboard.'
  - 'Provides a prototype foundation for monitoring the Hour Meter and fuel level of operational units.'
links:
  - label: 'GitHub repository'
    url: 'https://github.com/maa040424/prototipe_monitoring_towerlamp_code'
---

This project is a technical prototype for evaluating a real-time, web-based approach to monitoring Tower Light (TLTS) field units.

Its main focus is testing how stably data can be read from the serial interface and showing important operational information, such as operating hours and remaining fuel, instantly on a monitoring screen.
