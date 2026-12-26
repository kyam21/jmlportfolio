/* =========================================================
   JML portfolio · behaviour
   ========================================================= */

(() => {
    "use strict";

    /* ---------------------------------------------------------
       PROJECT DATA
       Facts only: every figure below comes from the project
       papers in assets/projects (see PRODUCT.md).
    --------------------------------------------------------- */

    const projects = {

        pawtect: {
            ref: "U4",
            title: "PAWTECT",
            subtitle: "Community-based wireless dog detection and alert system",
            meta: "Capstone · Team of 4",
            images: [
                { src: "assets/projects/pawtect/hardware.jpg", alt: "Exploded view of the edge node: Raspberry Pi Zero 2W, Pi camera, LoRa HAT and 3010 fan inside a 3D-printed case, mounted on a street post", caption: "Edge node: Raspberry Pi Zero 2W, camera, LoRa HAT and fan in a 3D-printed case on a post." },
                { src: "assets/projects/pawtect/dashboard-blurred.jpg", alt: "PAWTECT web dashboard listing a registered dog with owner confirmed and a stray dog reported to the authority", caption: "Dashboard: registered and stray detections with their status. Owner name blurred." },
                { src: "assets/projects/pawtect/register.png", alt: "PAWTECT registration form with dog details, fur pattern and texture, owner details and photo uploads", caption: "Registration form for dogs and their owners." }
            ],
            sections: [
                { title: "The problem", body: "The Philippines has an estimated 12 million stray dogs, and dog registries are largely kept by hand. Identifying whether a roaming dog is registered, and reaching its owner, is slow." },
                { title: "What we built", list: [
                    "A camera node on a Raspberry Pi Zero 2W runs a YOLOv8-based model to detect dogs at the edge, then crops and compresses each detection.",
                    "Detections travel over a Waveshare SX1262 LoRa HAT to the hub, so the system does not depend on internet coverage.",
                    "The hub matches each dog against registered owner and pet profiles in a SQL database, then sends an SMS alert to the owner or local authority.",
                    "A Flask web app for registering dogs and owners and for monitoring detections."
                ] },
                { title: "My part", body: "The web application (dashboard and registration), the database, the computer-vision workflow, and integrating the parts into one working system." },
                { title: "Results", table: [
                    ["Dog detection accuracy (Pi Zero 2W, 300 images)", "90.2%"],
                    ["Detection precision", "92.7%"],
                    ["Detection recall", "89.3%"],
                    ["Individual dog recognition accuracy (15 registered dogs)", "86.2%"],
                    ["Recognition precision", "88.8%"]
                ], note: "Measured over 30 trials in a controlled setting. Field deployment was outside the study's scope." },
                { title: "Technologies", pads: ["Python", "Flask", "SQL", "YOLOv8", "Computer vision", "Raspberry Pi", "LoRa", "SMS alerts"] },
                { title: "Evidence", evidence: [
                    { label: "Research summary (IMRAD)", url: "assets/projects/pawtect/imrad.pdf", size: "PDF, 1.4 MB" },
                    { label: "User manual", url: "assets/projects/pawtect/user-manual.pdf", size: "PDF, 2.4 MB" },
                    { label: "Full capstone manuscript", url: "assets/projects/pawtect/pawtect-manuscript.pdf", size: "PDF, 10.8 MB, 209 pages" }
                ] }
            ]
        },

        "smart-safety-bag": {
            ref: "U5",
            title: "Smart Reflective Safety Bag",
            subtitle: "Wearable visibility system for cyclists",
            meta: "Published in IJRISS · Embedded",
            images: [
                { src: "assets/projects/smart-safety-bag/main.jpg", alt: "Project team presenting the Smart Reflective Safety Bag", caption: "The project team presenting the bag." }
            ],
            sections: [
                { title: "The problem", body: "Cyclists are hard to see in low light, and drivers behind them get no warning when they brake." },
                { title: "What we built", list: [
                    "A bag with automated light indicators driven by an ESP32.",
                    "An MPU6050 accelerometer detects braking; an LDR detects ambient light so the lights switch on by themselves when it gets dark.",
                    "BLE and ESP-NOW for wireless links between the parts."
                ] },
                { title: "My part", body: "Development and integration of the embedded system and the supporting hardware." },
                { title: "Technologies", pads: ["ESP32", "MPU6050", "LDR light sensor", "BLE", "ESP-NOW"] },
                { title: "Evidence", evidence: [
                    { label: "Peer-reviewed paper in IJRISS", url: "https://rsisinternational.org/journals/ijriss/view/enhancing-cyclist-visibility-using-a-smart-reflective-safety-bag-with-automated-light-indicators", size: "External site", external: true }
                ] }
            ]
        },

        "smart-touch-mouse": {
            ref: "U6",
            title: "Smart Touch Mouse",
            subtitle: "SmartTouch ClickPad: a mouse with a full-width touchpad",
            meta: "Academic · Human interface device",
            images: [
                { src: "assets/projects/smart-touch-mouse/main.jpg", alt: "SmartTouch ClickPad prototype: a laptop touchpad mounted on a 3D-printed mouse body, wired to a breadboard microcontroller", caption: "Working prototype: touchpad on a 3D-printed body, wired to the controller." }
            ],
            sections: [
                { title: "The idea", body: "Replace the left and right buttons with a full-width capacitive touchpad that supports multi-touch gestures, including a gesture to switch between devices without a physical toggle." },
                { title: "How it works", list: [
                    "An Arduino Pro Micro acts as the USB HID controller, so the computer sees a normal mouse.",
                    "An ESP32 handles touch processing and the Bluetooth connection.",
                    "A standard mouse PCB provides optical tracking."
                ] },
                { title: "My part", body: "Hardware integration and implementing the touchpad-based interaction." },
                { title: "Design targets", table: [
                    ["Wired latency", "9–11 ms"],
                    ["Bluetooth latency", "20–35 ms"],
                    ["Device switching (gesture)", "2–4 s"]
                ], note: "Targets from the technical paper, not measured results." },
                { title: "Technologies", pads: ["Arduino Pro Micro", "ESP32", "USB HID", "Bluetooth", "Capacitive touch"] },
                { title: "Evidence", evidence: [
                    { label: "Technical paper", url: "assets/projects/smart-touch-mouse/smart-touch-mouse.pdf", size: "PDF, 477 KB" }
                ] }
            ]
        },

        "item-tracker": {
            ref: "U7",
            title: "Item Tracker",
            subtitle: "Internal item tracking and management web app",
            meta: "Internship · Quikzle Marketing Corp.",
            images: [
                { src: "assets/projects/item-tracker/main.jpg", alt: "Item Tracker web app open on a workstation at Quikzle", caption: "In use at a Quikzle workstation." }
            ],
            sections: [
                { title: "What it is", body: "A web-based system for tracking and managing company items, built and deployed during my IT internship at Quikzle Marketing Corp." },
                { title: "My part", body: "Built it end to end and deployed it for internal use." },
                { title: "Technologies", pads: ["Python", "Flask", "SQL"] },
                { title: "Note", body: "This is an internal company tool, so its code and data stay with Quikzle." }
            ]
        },

        "leave-system": {
            ref: "U8",
            title: "Leave System",
            subtitle: "Employee leave management web app",
            meta: "Internship · Quikzle Marketing Corp.",
            images: [
                { src: "assets/projects/leave-system/leave-proof.jpg", alt: "Leave System annual summary screen with leave credits and balances, open on an office workstation", caption: "Annual summary screen: leave taken, credits and balances per employee." },
                { src: "assets/projects/leave-system/main.jpg", alt: "Leave System in use at Quikzle", caption: "In use at Quikzle." }
            ],
            sections: [
                { title: "What it is", body: "A web-based system for employee leave management and record keeping, including leave credits, balances and annual summaries. Built and deployed during my IT internship." },
                { title: "My part", body: "Built it end to end and deployed it for internal use." },
                { title: "Technologies", pads: ["Python", "Flask", "SQL"] },
                { title: "Note", body: "This is an internal company tool, so its code and data stay with Quikzle." }
            ]
        },

        "air-cooling": {
            ref: "U9",
            title: "Automatic Air Cooling",
            subtitle: "Heat-index controlled cooling with a DHT11 sensor",
            meta: "Academic · Team of 6",
            images: [
                { src: "assets/projects/automatic-air-cooling/main.jpg", alt: "First page of the Automatic Air Cooling System technical paper", caption: "From the technical paper." }
            ],
            sections: [
                { title: "What it does", body: "An Arduino Nano reads temperature and humidity from a DHT11 sensor, computes the heat index, and runs a PWM-controlled DC fan once the heat index reaches 35 °C. A 128×64 LCD shows the readings and warnings." },
                { title: "How we got there", list: [
                    "Modeled in Tinkercad and checked with 10 structured test cases, then tested on real hardware.",
                    "Iterated through five builds: relays and an AMS1117 module solved power problems, PWM replaced on/off fan control, and an Arduino Nano replaced a failed Uno."
                ] },
                { title: "My part", body: "Developed the embedded system and the sensor-based control logic." },
                { title: "Technologies", pads: ["Arduino Nano", "DHT11", "PWM fan control", "128×64 LCD", "Tinkercad"] },
                { title: "Evidence", evidence: [
                    { label: "Technical paper", url: "assets/projects/automatic-air-cooling/air-cooling-system.pdf", size: "PDF, 430 KB" }
                ] }
            ]
        },

        "barangay-census": {
            ref: "U10",
            title: "Barangay Census System",
            subtitle: "Population and household information system",
            meta: "Academic · Database application",
            images: [
                { src: "assets/projects/barangay-census/main.png", alt: "Barangay Population Census System screen", caption: "The census system." }
            ],
            sections: [
                { title: "What it is", body: "A system that organizes resident and household information for a barangay population census." },
                { title: "My part", body: "Developed the system as an academic software project." },
                { title: "Technologies", pads: ["Python", "SQL", "Database design"] }
            ]
        }
    };

    const order = Object.keys(projects);


    /* ---------------------------------------------------------
       HELPERS
    --------------------------------------------------------- */

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    function el(tag, props = {}, children = []) {
        const node = document.createElement(tag);
        Object.entries(props).forEach(([key, value]) => {
            if (key === "class") node.className = value;
            else if (key === "text") node.textContent = value;
            else node.setAttribute(key, value);
        });
        [].concat(children).forEach(child => {
            if (child) node.append(child);
        });
        return node;
    }

    function icon(id) {
        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("class", "icon");
        svg.setAttribute("aria-hidden", "true");
        const use = document.createElementNS(ns, "use");
        use.setAttribute("href", "#" + id);
        svg.append(use);
        return svg;
    }


    /* ---------------------------------------------------------
       MOBILE MENU
    --------------------------------------------------------- */

    const menuToggle = $(".menu-toggle");
    const siteNav = $("#site-nav");

    if (menuToggle && siteNav) {
        menuToggle.addEventListener("click", () => {
            const open = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!open));
            siteNav.classList.toggle("open", !open);
        });

        $$("a", siteNav).forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.setAttribute("aria-expanded", "false");
                siteNav.classList.remove("open");
            });
        });
    }


    /* ---------------------------------------------------------
       CURRENT SECTION: nav LED tracks where you are
    --------------------------------------------------------- */

    const navLinks = $$(".site-nav a");
    const sections = navLinks
        .map(link => document.getElementById(link.getAttribute("href").slice(1)))
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting || window.scrollY < 200) return;
                navLinks.forEach(link => {
                    const active = link.getAttribute("href") === "#" + entry.target.id;
                    if (active) link.setAttribute("aria-current", "true");
                    else link.removeAttribute("aria-current");
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        sections.forEach(section => observer.observe(section));

        // back at the top of the board: no section LED is lit
        window.addEventListener("scroll", () => {
            if (window.scrollY < 200) navLinks.forEach(link => link.removeAttribute("aria-current"));
        }, { passive: true });
    }


    /* ---------------------------------------------------------
       SKILL BUS: hovering a project lights its skills;
       pressing a skill highlights the projects that use it
    --------------------------------------------------------- */

    const skillButtons = $$(".skill");
    const parts = $$(".part[data-skills]");
    const busStatus = $(".bus-status");

    function skillsOf(part) {
        return (part.dataset.skills || "").split(/\s+/).filter(Boolean);
    }

    function lightSkills(list) {
        skillButtons.forEach(button => {
            button.classList.toggle("lit", list.includes(button.dataset.skill));
        });
    }

    parts.forEach(part => {
        const on = () => lightSkills(skillsOf(part));
        const off = () => lightSkills([]);
        part.addEventListener("mouseenter", on);
        part.addEventListener("mouseleave", off);
        part.addEventListener("focusin", on);
        part.addEventListener("focusout", off);
    });

    /* Live board: a chosen skill sends a signal along copper traces to its projects.
       Wide screens draw the traces; on narrow screens each match lights as it scrolls into view. */

    const bench = $(".bench");
    const partsGrid = $(".parts");
    const skillPanel = $(".skill-bus");
    const wideBench = window.matchMedia("(min-width: 1021px)");
    const calmMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const SVG_NS = "http://www.w3.org/2000/svg";

    let traceLayer = null;
    let traces = [];
    let traceSource = null;
    let traceTimers = [];
    let arrivalObserver = null;

    function tracePath(button, part) {
        const origin = bench.getBoundingClientRect();
        const from = button.getBoundingClientRect();
        const panelRight = skillPanel.getBoundingClientRect().right - origin.left;
        const blocked = skillButtons.some(other => {
            const box = other.getBoundingClientRect();
            return other !== button && box.left >= from.right && Math.abs(box.top - from.top) < 4;
        });

        const trunk = (panelRight + partsGrid.offsetLeft) / 2;
        const left = part.offsetLeft;
        const raised = part.classList.contains("match") ? 3 : 0;
        const entry = part.offsetTop + 23.5 - raised;     /* the copper stub on each card */

        /* leave from the side, or slip through the gap under the row when another skill is in the way */
        const start = blocked
            ? `M${from.right - origin.left - 14} ${from.bottom - origin.top}V${from.bottom - origin.top + 3}`
            : `M${from.right - origin.left} ${from.top + from.height / 2 - origin.top}`;

        /* second-column cards are reached through the gaps between cards */
        return left > partsGrid.offsetLeft + 4
            ? `${start}H${trunk}V${part.offsetTop - 13}H${left - 10}V${entry}H${left}`
            : `${start}H${trunk}V${entry}H${left}`;
    }

    function addTrace(className, d) {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("class", className);
        path.setAttribute("pathLength", "1");
        path.setAttribute("d", d);
        traceLayer.append(path);
        return path;
    }

    function clearTraces() {
        traceTimers.forEach(clearTimeout);
        traceTimers = [];
        if (arrivalObserver) arrivalObserver.disconnect();
        arrivalObserver = null;
        if (traceLayer) traceLayer.replaceChildren();
        traces = [];
        traceSource = null;
        parts.forEach(part => part.classList.remove("waiting", "signal"));
        skillButtons.forEach(button => button.classList.remove("signal"));
    }

    function sendSignal(button, targets, arrive) {
        if (!wideBench.matches) return;

        if (!traceLayer) {
            traceLayer = document.createElementNS(SVG_NS, "svg");
            traceLayer.setAttribute("class", "traces");
            traceLayer.setAttribute("aria-hidden", "true");
            bench.append(traceLayer);
        }

        traceSource = button;
        targets.forEach((part, index) => {
            const d = tracePath(button, part);
            const line = addTrace("trace", d);
            const trace = { part, paths: [line] };
            traces.push(trace);

            if (calmMotion.matches) {
                arrive(part);
                return;
            }

            const length = line.getTotalLength();
            const timing = {
                duration: Math.min(1100, 320 + length * .6),
                delay: index * 90,
                easing: "cubic-bezier(.3, 0, .2, 1)",
                fill: "both"
            };
            const spark = 16 / length;
            const pulse = addTrace("trace-signal", d);
            trace.paths.push(pulse);

            line.animate([
                { strokeDasharray: "1 1", strokeDashoffset: 1 },
                { strokeDasharray: "1 1", strokeDashoffset: 0 }
            ], timing);
            pulse.animate([
                { strokeDasharray: `${spark} 2`, strokeDashoffset: spark },
                { strokeDasharray: `${spark} 2`, strokeDashoffset: spark - 1 }
            ], timing);

            traceTimers.push(setTimeout(() => {
                pulse.remove();
                trace.paths = [line];
                arrive(part);
            }, timing.duration + timing.delay));
        });
    }

    /* the skill panel is sticky, so the traces follow it while the page scrolls */
    let traceFrame = 0;
    function followPanel() {
        if (!traceSource || traceFrame) return;
        traceFrame = requestAnimationFrame(() => {
            traceFrame = 0;
            if (!traceSource) return;
            traces.forEach(({ part, paths }) => {
                const d = tracePath(traceSource, part);
                paths.forEach(path => path.setAttribute("d", d));
            });
        });
    }

    window.addEventListener("scroll", followPanel, { passive: true });
    if (bench && "ResizeObserver" in window) new ResizeObserver(followPanel).observe(bench);
    wideBench.addEventListener("change", () => {
        const pressed = skillButtons.find(b => b.getAttribute("aria-pressed") === "true");
        clearTraces();
        if (pressed) connect(pressed);
    });

    function connect(button) {
        const matches = parts.filter(part => part.classList.contains("match"));
        const arrive = part => part.classList.remove("waiting");

        if (wideBench.matches) {
            matches.forEach(part => part.classList.add("waiting"));
            sendSignal(button, matches, arrive);
        } else if ("IntersectionObserver" in window && !calmMotion.matches) {
            matches.forEach(part => part.classList.add("waiting"));
            arrivalObserver = new IntersectionObserver(entries => {
                entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
                    arrivalObserver.unobserve(target);
                    traceTimers.push(setTimeout(arrive, 180, target));
                });
            }, { rootMargin: "0px 0px -30% 0px" });
            matches.forEach(part => arrivalObserver.observe(part));
        }
    }

    /* once per visit to the section, show the idea without selecting anything */
    let demoDone = false;
    function endDemo() {
        demoDone = true;
        demoObserver?.disconnect();
    }

    const demoObserver = "IntersectionObserver" in window && skillPanel && skillButtons.length
        ? new IntersectionObserver(entries => {
            if (demoDone || !entries.some(entry => entry.isIntersecting)) return;
            endDemo();
            if (!wideBench.matches || calmMotion.matches) return;

            const button = skillButtons[0];
            button.classList.add("signal");
            sendSignal(button, parts.filter(part => skillsOf(part).includes(button.dataset.skill)),
                part => part.classList.add("signal"));
            traceTimers.push(setTimeout(clearTraces, 3200));
        }, { threshold: .4 })
        : null;
    demoObserver?.observe(skillPanel);

    skillButtons.forEach(button => {
        button.addEventListener("click", () => {
            endDemo();
            clearTraces();

            const wasPressed = button.getAttribute("aria-pressed") === "true";
            skillButtons.forEach(b => b.setAttribute("aria-pressed", "false"));

            if (wasPressed) {
                parts.forEach(part => part.classList.remove("match", "dim"));
                if (busStatus) busStatus.textContent = "";
                return;
            }

            button.setAttribute("aria-pressed", "true");
            const skill = button.dataset.skill;
            let count = 0;

            parts.forEach(part => {
                const uses = skillsOf(part).includes(skill);
                part.classList.toggle("match", uses);
                part.classList.toggle("dim", !uses);
                if (uses) count += 1;
            });

            connect(button);

            if (busStatus) {
                const label = button.textContent.trim();
                busStatus.textContent = count === 1
                    ? `1 project uses ${label}. Press it again to show all.`
                    : `${count} projects use ${label}. Press it again to show all.`;
            }
        });
    });


    /* ---------------------------------------------------------
       PROJECT DIALOG
    --------------------------------------------------------- */

    const dialog = $("#project-dialog");
    const dialogRef = $("#dialog-ref");
    const dialogTitle = $("#dialog-title");
    const dialogSubtitle = $("#dialog-subtitle");
    const dialogMeta = $("#dialog-meta");
    const dialogGallery = $("#dialog-gallery");
    const dialogSections = $("#dialog-sections");
    const dialogBody = $(".dialog-body", dialog || document);
    const closeBtn = $("#dialog-close");
    const prevBtn = $("#dialog-prev");
    const nextBtn = $("#dialog-next");

    let currentId = null;
    let returnFocus = null;

    function renderSection(section) {
        const wrap = el("section", { class: "dialog-section" }, [el("h3", { text: section.title })]);

        if (section.body) wrap.append(el("p", { text: section.body }));

        if (section.list) {
            wrap.append(el("ul", { class: "list" }, section.list.map(item => el("li", { text: item }))));
        }

        if (section.table) {
            const rows = section.table.map(([label, value]) =>
                el("tr", {}, [el("th", { scope: "row", text: label }), el("td", { text: value })])
            );
            wrap.append(el("table", { class: "spec" }, [el("tbody", {}, rows)]));
        }

        if (section.note) wrap.append(el("p", { class: "note", text: section.note }));

        if (section.pads) {
            wrap.append(el("ul", { class: "pads pads-static" }, section.pads.map(p => el("li", { text: p }))));
        }

        if (section.evidence) {
            const links = section.evidence.map(item => {
                const a = el("a", { href: item.url, target: "_blank", rel: "noopener" }, [
                    icon(item.external ? "i-external" : "i-file"),
                    el("span", { text: item.label }),
                    el("small", { text: item.size }),
                    el("span", { class: "sr-only", text: ", opens in a new tab" })
                ]);
                return el("li", {}, [a]);
            });
            wrap.append(el("ul", { class: "evidence" }, links));
        }

        return wrap;
    }

    function fillDialog(id) {
        const project = projects[id];
        if (!project) return false;

        currentId = id;
        const index = order.indexOf(id);

        dialogRef.textContent = `${project.ref} · Project ${index + 1} of ${order.length}`;
        dialogTitle.textContent = project.title;
        dialogSubtitle.textContent = project.subtitle;
        dialogMeta.textContent = project.meta;

        dialogGallery.replaceChildren(...project.images.map(image => {
            const img = el("img", { src: image.src, alt: image.alt, loading: "lazy" });
            const link = el("a", { href: image.src, target: "_blank", rel: "noopener" }, [
                img,
                el("span", { class: "sr-only", text: "Open full-size image in a new tab" })
            ]);
            return el("figure", {}, [link, el("figcaption", { text: image.caption })]);
        }));

        dialogSections.replaceChildren(...project.sections.map(renderSection));

        prevBtn.setAttribute("aria-label", `Previous project: ${projects[order[(index - 1 + order.length) % order.length]].title}`);
        nextBtn.setAttribute("aria-label", `Next project: ${projects[order[(index + 1) % order.length]].title}`);

        if (dialogBody) dialogBody.scrollTop = 0;
        return true;
    }

    function openProject(id, { push = true } = {}) {
        if (!dialog || !fillDialog(id)) return;

        if (!dialog.open) {
            returnFocus = document.activeElement;
            dialog.showModal();
            document.body.classList.add("dialog-open");
        }

        closeBtn.focus();

        const hash = "#project-" + id;
        if (push && location.hash !== hash) {
            history.pushState({ project: id }, "", hash);
        }
    }

    function finishClose() {
        document.body.classList.remove("dialog-open");
        currentId = null;
        if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
        returnFocus = null;
    }

    function closeProject({ fromHistory = false } = {}) {
        if (!dialog || !dialog.open) return;
        dialog.close();
        finishClose();
        if (!fromHistory && location.hash.startsWith("#project-")) {
            history.pushState(null, "", location.pathname + location.search);
        }
    }

    function step(delta) {
        if (!currentId) return;
        const index = order.indexOf(currentId);
        const next = order[(index + delta + order.length) % order.length];
        fillDialog(next);
        history.replaceState({ project: next }, "", "#project-" + next);
    }

    if (dialog) {
        $$("[data-project]").forEach(trigger => {
            if (trigger.tagName !== "BUTTON") return;
            trigger.addEventListener("click", event => {
                event.preventDefault();
                openProject(trigger.dataset.project);
            });
        });

        closeBtn.addEventListener("click", () => closeProject());
        prevBtn.addEventListener("click", () => step(-1));
        nextBtn.addEventListener("click", () => step(1));

        // Escape: the browser fires "cancel" on a modal dialog
        dialog.addEventListener("cancel", event => {
            event.preventDefault();
            closeProject();
        });

        // click on the backdrop (outside the dialog box) closes it
        dialog.addEventListener("click", event => {
            if (event.target !== dialog) return;
            const box = dialog.getBoundingClientRect();
            const inside = event.clientX >= box.left && event.clientX <= box.right &&
                event.clientY >= box.top && event.clientY <= box.bottom;
            if (!inside) closeProject();
        });

        dialog.addEventListener("keydown", event => {
            if (event.target.closest("a, button") && event.target !== prevBtn && event.target !== nextBtn) return;
            if (event.key === "ArrowLeft") step(-1);
            if (event.key === "ArrowRight") step(1);
        });

        // Back / Forward and shared links: #project-<id>
        function syncFromHash() {
            const match = location.hash.match(/^#project-(.+)$/);
            if (match && projects[match[1]]) openProject(match[1], { push: false });
            else closeProject({ fromHistory: true });
        }

        window.addEventListener("popstate", syncFromHash);
        if (location.hash.startsWith("#project-")) syncFromHash();
    }


    /* ---------------------------------------------------------
       COPY EMAIL
    --------------------------------------------------------- */

    $$(".copy-email").forEach(button => {
        const label = $(".copy-label", button);
        button.addEventListener("click", async () => {
            const text = button.dataset.copy;
            try {
                await navigator.clipboard.writeText(text);
                button.dataset.copied = "true";
                if (label) label.textContent = "Copied";
            } catch (error) {
                if (label) label.textContent = "Select and copy above";
            }
            setTimeout(() => {
                button.dataset.copied = "false";
                if (label) label.textContent = "Copy email";
            }, 2400);
        });
    });

})();
