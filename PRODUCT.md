# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers in the Philippines (Metro Manila / Rizal) screening candidates for **IT Support** and **Junior System Administrator** roles. They skim fast (often under a minute, often on a phone from a LinkedIn or job-board link), looking for: what role he wants, availability, proof he can support users and run systems, and an easy way to get the resume or make contact.

Secondary: hiring managers for **junior developer** roles (third priority), and technical reviewers who open project details and evidence PDFs.

## Product Purpose

Personal portfolio of **John Michael C. Llantino**, B.S. Computer Engineering (EARIST, Manila). It exists to get him interviews. Success = a visitor understands within seconds that he is an available-now IT Support / Jr. System Administrator candidate with verified credentials and real hardware + software work, then opens the resume or emails him.

Role priority (confirmed by the owner):
1. IT Support
2. Junior System Administrator
3. Software development

Availability (confirmed): available now, on-site or hybrid, based in Antipolo City, Rizal.

## Positioning

An IT support / sysadmin candidate who has actually built and integrated systems end to end: a co-authored, peer-reviewed publication (IJRISS), a capstone running computer vision on a Raspberry Pi Zero 2W edge node with LoRa links to a hub, internal web tools deployed during his internship, and verifiable Google + TESDA credentials. Most entry-level IT candidates can show certificates; few can show engineered systems with measured results.

## Operating Context

- Visitors arrive from LinkedIn, job applications, or a shared link (Messenger/LinkedIn previews matter).
- The resume PDF (`documents/resume.pdf`) is the main conversion artifact; email (`llantinojohn@gmail.com`) and LinkedIn (`linkedin.com/in/llantinojm`) are the contact channels.
- Hosted as a static site (plain HTML/CSS/JS, no build step) from the GitHub repo `kyam21/jmlportfolio`.

## Capabilities and Constraints

- Static site: `index.html`, `css/style.css`, `js/script.js`; project details open in an in-page dialog driven by data in `script.js`.
- **No public code**: do not add a GitHub link or claim open-source repos. Show work through screenshots, photos, papers and descriptions instead. Internship tools are internal.
- Must work well on phones (primary skim device) and with keyboard / screen readers.
- `.github/workflows/sync-servicedesk.yml`, `scripts/sync-servicedesk.js`, `data/servicedesk.json` exist but are empty placeholders; leave them untouched.

## Evidence on Hand

Use only these facts; do not invent figures, employers, testimonials or metrics.

- **Internship**: IT Intern, Quikzle Marketing Corp., July–September 2025, under the IT Supervisor. Hardware/software troubleshooting, network support, end-user technical assistance, workstation setup, software installation, daily IT operations. Built internal tools: **Item Tracker** and **Leave System Management** (Python, Flask, SQL). No user counts or ticket volumes are documented; keep these qualitative.
- **PAWTECT** (capstone, team of 4: Llantino, Oligane, Reñido, Tuastumban). His part: web application, database, computer-vision workflow, system integration. From `assets/projects/pawtect/imrad.pdf`:
  - YOLOv8-based detection (Model A) on a Raspberry Pi Zero 2W edge node: **90.2% accuracy, 92.7% precision, 89.3% recall, F1 91.0%** over 30 trials / 300 images (trained on ~5,000 COCO dog images + 94 others).
  - Individual dog recognition (Model B) on the hub PC: **86.2% accuracy, 88.8% precision**, F1 87.5%, on 15 registered dogs from 10 owners (268 cropped images).
  - Waveshare SX1262 LoRa HAT links edge node to hub; tests ran at 5 m with chunked transfer (do **not** claim long-range distances). SMS alerts to owners/authorities on match.
  - Assets: `dashboard.jpg`, `register.png`, `hardware.jfif`, `conceptual.jpg`; PDFs `pawtect-manuscript.pdf` (11 MB, 209 pp), `imrad.pdf`, `user-manual.pdf`.
  - `dashboard.jpg` shows a real person's name; blur or crop it before featuring.
- **Smart Reflective Safety Bag**: published in IJRISS ("Enhancing Cyclist Visibility Using a Smart Reflective Safety Bag with Automated Light Indicators"). ESP32, MPU6050 braking detection, LDR ambient-light detection, BLE, ESP-NOW. His part: embedded system and hardware integration. Photo is a group shot.
- **SmartTouch ClickPad Mouse**: full-width capacitive touchpad replacing mouse buttons, gesture-based multi-device switching; Arduino Pro Micro HID controller + ESP32 touch processing. Paper lists *design targets* (wired 9–11 ms, BLE 20–35 ms, ~60% faster device switching); present only as targets, not measured results.
- **Automatic Air Cooling System** (team of 6): Arduino Nano + DHT11, heat-index logic switches a PWM-controlled DC fan at ≥35 °C, 128×64 LCD; 10 structured test cases in Tinkercad plus real-world tests; iterated through five hardware builds (power issues solved with relays/AMS1117, Uno replaced by Nano).
- **Barangay Population Census System**: academic Python + SQL system for resident and household records.
- **Credentials**: Google IT Support Professional Certificate (ZB2MBAEKJH4Z), Google AI Professional (P8WX2ELSCDIK), TESDA NC II Computer Systems Servicing (issued 2024, expires 2029), plus Google courses: Technical Support Fundamentals, The Bits and Bytes of Computer Networking, Foundations of Cybersecurity, Play It Safe: Manage Security Risks (Coursera verify links in current `index.html`).
- **Skills**: Python, SQL, Flask, HTML/CSS/JS, C++; hardware & software troubleshooting, networking, computer systems servicing; Raspberry Pi, embedded systems, computer vision; SolidWorks, AutoCAD, microprocessors, CNC.
- Portrait: `images/me3.jpg` (formal, off-camera).
- Absent: GitHub/public code, testimonials, internship metrics, phone number.

## Product Principles

1. Lead with the ask: role, availability and location are visible before any scrolling.
2. Proof over adjectives: every claim points to a verifiable credential, paper, measured result or real photo.
3. Support-first, builder-second: IT Support and sysadmin readiness lead; engineering projects show depth, not a career switch.
4. Respect the skim: a recruiter gets the full picture in 30 seconds on a phone; depth is one tap away.
5. Never overclaim: no invented numbers, ranges or repos.

## Accessibility & Inclusion

WCAG 2.2 AA: sufficient contrast for all text including small labels, full keyboard support with proper dialog focus handling, reduced-motion support, meaningful alt text.
