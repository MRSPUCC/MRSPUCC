// Officers: paste the real links here each semester. Leave empty to keep the button inactive.
var LINKS = { apply: "" };
Object.keys(LINKS).forEach(function (k) {
  var el = document.getElementById(k);
  if (el && LINKS[k]) {
    el.href = LINKS[k]; el.target = "_blank"; el.rel = "noopener noreferrer";
    el.removeAttribute("aria-disabled");
    el.removeAttribute("tabindex");
  } else if (el) {
    el.addEventListener("click", function (event) { event.preventDefault(); });
  }
});
var HOME_TITLE = document.title;
var nav = document.getElementById("site-nav");
var toggle = document.querySelector(".nav-toggle");
var firstRoute = true;

function setMenu(open) {
  if (open) {
    nav.classList.remove("closing");
    nav.classList.add("open");
  } else if (nav.classList.contains("open")) {
    nav.classList.remove("open");
    nav.classList.add("closing");
    window.setTimeout(function () { nav.classList.remove("closing"); }, 430);
  }
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
var roadmapCompactLayout = window.matchMedia("(max-width: 860px)");

document.querySelectorAll(".faq-list details").forEach(function (detail) {
  var answer = detail.querySelector("p");
  var summary = detail.querySelector("summary");

  detail.addEventListener("toggle", function () {
    if (!detail.open || reduceMotion.matches) return;
    answer.animate(
      [{ opacity: 0, transform: "translateY(-18px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 420, easing: "cubic-bezier(.22,.78,.24,1)", fill: "backwards" }
    );
  });

  summary.addEventListener("click", function (event) {
    if (!detail.open || reduceMotion.matches) return;
    event.preventDefault();
    var closing = answer.animate(
      [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-18px)" }],
      { duration: 260, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }
    );
    closing.onfinish = function () {
      detail.open = false;
      closing.cancel();
    };
  });
});

var ROADMAP_PROGRESS_KEY = "mrsp_roadmap_progress";
var ROADMAP_COURSES = [
  {
    id: "get-started",
    title: "Get Started",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "01",
    description: "Workshop safety, starter kit anatomy, basic tools, and how to use the MRSP-UCC robotics handbook.",
    resources: [
      { label: "MRSP-UCC Workshop Safety Checklist", type: "Guide" },
      { label: "Starter Kit Parts Inventory Sheet", type: "Reference" }
    ],
    modules: [
      {
        id: "gs-m1",
        title: "Module 1: Welcome & Workshop Basics",
        lessons: [
          {
            id: "gs-1-0",
            code: "1.0",
            title: "Course Overview",
            summary: "What this roadmap covers and how to progress from zero experience to your first robot.",
            tip: "You do not need prior coding or electronics experience. Every module ends with a mini hands-on build."
          },
          {
            id: "gs-1-1",
            code: "1.1",
            title: "Lab Safety & Golden Rules",
            summary: "Always unplug USB and battery power before changing jumper wires. Double-check 5V and GND polarity before powering on.",
            tip: "Prop your robot chassis on a block during motor tests so it does not drive off the table."
          },
          {
            id: "gs-1-2",
            code: "1.2",
            title: "Starter Kit & Tool Anatomy",
            summary: "Identify your microcontroller (Arduino / micro:bit / SPIKE Hub), breadboard power rails, jumper wires, resistors, and sensors.",
            tip: "Red wires = 5V/VCC, Black wires = GND, Yellow/Blue = Signal pins."
          }
        ]
      },
      {
        id: "gs-m2",
        title: "Module 2: Activity — Kit Checkoff",
        lessons: [
          {
            id: "gs-2-0",
            code: "2.0",
            title: "Hands-On: Organize & Test Your Kit",
            summary: "Lay out every part in your kit, verify your USB data cable works with your laptop, and pick your first coding track (C++, Python, or SPIKE Prime).",
            tip: "Some phone USB cables are charging-only—if your board is not detected, swap to a data-capable cable."
          }
        ]
      }
    ]
  },
  {
    id: "cpp-beginners",
    title: "C++ for Beginners",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "C++",
    description: "Learn Arduino C/C++ basics (bool, HIGH/LOW, loops), wire LEDs, sensors, and I2C LCDs, and build a prototype.",
    resources: [
      { label: "Arduino IDE Download & Setup", type: "Software" },
      { label: "LiquidCrystal_I2C Library Guide", type: "Library" }
    ],
    modules: [
      {
        id: "cpp-m1",
        title: "Module 1: C++ Fundamentals for Robotics",
        lessons: [
          {
            id: "cpp-1-0",
            code: "1.0",
            title: "Course Overview & Arduino IDE",
            summary: "Install Arduino IDE, select your board (Arduino Uno/Nano), and pick the right COM port.",
            tip: "Every Arduino sketch has two main blocks: setup() runs once, loop() repeats forever.",
            codeSnippet: "void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH); // ON\n  delay(500);\n  digitalWrite(13, LOW);  // OFF\n  delay(500);\n}"
          },
          {
            id: "cpp-1-1",
            code: "1.1",
            title: "Variables, bool, HIGH & LOW",
            summary: "Use int for numbers (like motor speed), bool for true/false states, and HIGH/LOW to turn pins ON or OFF.",
            tip: "Always end C++ statements with a semicolon (;).",
            codeSnippet: "int motorSpeed = 180;\nbool obstacleDetected = false;\n\nif (obstacleDetected == true) {\n  digitalWrite(13, HIGH);\n} else {\n  digitalWrite(13, LOW);\n}"
          }
        ]
      },
      {
        id: "cpp-m2",
        title: "Module 2: LEDs, Sensors & I2C LCD",
        lessons: [
          {
            id: "cpp-2-0",
            code: "2.0",
            title: "Wiring an LED + 220Ω Resistor",
            summary: "Connect the long leg (anode +) through a 220-ohm resistor to Pin 13, and the short leg (cathode -) to GND.",
            tip: "Never connect an LED directly to 5V without a resistor."
          },
          {
            id: "cpp-2-1",
            code: "2.1",
            title: "Reading HC-SR04 & I2C LCD (SDA/SCL)",
            summary: "Wire HC-SR04 (TRIG -> Pin 9, ECHO -> Pin 10) and the 16x2 I2C LCD (SDA -> A4, SCL -> A5) to display live distance in cm.",
            tip: "Most I2C LCD modules use address 0x27 or 0x3F.",
            codeSnippet: "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  lcd.print(\"MRSP-UCC Ready!\");\n}"
          },
          {
            id: "cpp-2-2",
            code: "2.2",
            title: "Activity: Smart Proximity Alert Prototype",
            summary: "Build a prototype using an LED, HC-SR04 sensor, and I2C LCD: print live distance in cm and turn ON the LED whenever an object is closer than 15 cm. Write or prompt your own code!",
            tip: "Search keywords: \"HC-SR04 pulseIn distance cm\" and \"LiquidCrystal_I2C setCursor\"."
          }
        ]
      }
    ]
  },
  {
    id: "python-beginners",
    title: "Python for Beginners",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "Py",
    description: "Master Python basics—variables, lists, functions, and loops—for Raspberry Pi robotics and computer vision.",
    resources: [
      { label: "Python 3 & VS Code Setup", type: "Software" },
      { label: "Python Robotics Cheat Sheet", type: "Reference" }
    ],
    modules: [
      {
        id: "py-m1",
        title: "Module 1: Python Syntax Essentials",
        lessons: [
          {
            id: "py-1-0",
            code: "1.0",
            title: "Variables, Types & Print",
            summary: "Python uses clean indentation instead of curly braces {}. Store sensor readings in variables and print them for debugging.",
            tip: "Use descriptive names like left_sensor instead of x.",
            codeSnippet: "robot_name = \"MRSP-Bot\"\nspeed = 65\nis_running = True\n\nprint(f\"{robot_name} speed: {speed}%\")"
          },
          {
            id: "py-1-1",
            code: "1.1",
            title: "Conditionals, Loops & Functions",
            summary: "Write reusable functions for motor movement and use while loops to keep checking sensors.",
            tip: "Always include a small sleep delay inside infinite loops so the CPU stays cool.",
            codeSnippet: "def check_distance(cm):\n    if cm < 15:\n        return \"STOP\"\n    return \"GO\"\n\nfor d in [30, 12, 20]:\n    print(d, \"cm ->\", check_distance(d))"
          }
        ]
      },
      {
        id: "py-m2",
        title: "Module 2: Activity — Robot Logic Simulator",
        lessons: [
          {
            id: "py-2-0",
            code: "2.0",
            title: "Hands-On: Autonomous Decision Script",
            summary: "Write a Python script that takes simulated left/right sensor inputs and prints whether the robot should go Forward, Turn Left, Turn Right, or Stop.",
            tip: "Try extending it with a loop so it reacts to a list of 5 sensor readings."
          }
        ]
      }
    ]
  },
  {
    id: "spike-prime",
    title: "SPIKE Prime",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "SP",
    description: "Build and program LEGO SPIKE Prime robots using Scratch Word Blocks, motor ports, and color sensors.",
    resources: [
      { label: "LEGO Education SPIKE App", type: "Software" },
      { label: "Line Follower Calibration Guide", type: "Guide" }
    ],
    modules: [
      {
        id: "sp-m1",
        title: "Module 1: Hub, Motors & Sensors",
        lessons: [
          {
            id: "sp-1-0",
            code: "1.0",
            title: "SPIKE Hub & Word Blocks Overview",
            summary: "Connect your Large Hub via USB or Bluetooth and learn the key Scratch block categories: Events, Control, Movement, and Sensors.",
            tip: "Always set your movement motors (e.g., A and B) at the top of your program."
          },
          {
            id: "sp-1-1",
            code: "1.1",
            title: "Calibrating the Color Sensor",
            summary: "Read reflected light intensity (%) over white floor vs. black tape so you can pick a clean threshold (usually around 45–50%).",
            tip: "Mount the color sensor 1–2 studs above the mat for consistent readings."
          }
        ]
      },
      {
        id: "sp-m2",
        title: "Module 2: Project — Line Following Robot",
        lessons: [
          {
            id: "sp-2-0",
            code: "2.0",
            title: "Step-by-Step Build & Scratch Logic",
            summary: "Assemble a 2-wheel differential drive base with the color sensor in front. Use a Forever loop + If-Else block to steer left on black and right on white.",
            tip: "Start at 30–40% speed until your robot follows tight curves smoothly, then tune up.",
            codeSnippet: "# Word Blocks Logic:\nwhen program starts\nset movement motors to A + B\nforever:\n  if (reflection < 50%):\n    turn left (steer -30)\n  else:\n    turn right (steer +30)"
          }
        ]
      }
    ]
  },
  {
    id: "autocad-beginners",
    title: "AutoCAD for Beginners",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "CAD",
    description: "Design robot chassis plates, motor brackets, and competition frames with exact millimeter dimensions.",
    resources: [
      { label: "Autodesk Student Education Access", type: "License" },
      { label: "Standard M3 Screw & Motor Hole Sizes", type: "Reference" }
    ],
    modules: [
      {
        id: "cad-m1",
        title: "Module 1: 2D Sketching & Dimensions",
        lessons: [
          {
            id: "cad-1-0",
            code: "1.0",
            title: "Units, Grids & Basic Commands",
            summary: "Set drawing units to Millimeters (mm) and practice LINE (L), RECTANGLE (REC), CIRCLE (C), and TRIM (TR).",
            tip: "Always design robotics parts in millimeters—standard M3 screws use 3.2 mm clearance holes."
          },
          {
            id: "cad-1-1",
            code: "1.1",
            title: "Offsets, Fillets & Mounting Holes",
            summary: "Use OFFSET and FILLET to round sharp chassis corners and place symmetrical mounting slots for motors and battery packs.",
            tip: "Rounded corners prevent acrylic or 3D-printed chassis plates from cracking on impact."
          }
        ]
      },
      {
        id: "cad-m2",
        title: "Module 2: Activity — Mini Sumobot Chassis",
        lessons: [
          {
            id: "cad-2-0",
            code: "2.0",
            title: "Hands-On: 10x10 cm Baseplate Draft",
            summary: "Draft a 100 mm x 100 mm Mini Sumobot baseplate with wheel cutouts, two motor bracket holes, and a front scoop mounting edge.",
            tip: "Export as DXF if sending to a laser cutter."
          }
        ]
      }
    ]
  },
  {
    id: "felta-aisteam",
    title: "Felta: AI Steam 101S",
    level: "Intermediate",
    version: "Ver.1.0",
    symbol: "AI",
    description: "Set up the Felta / Nashenbot AISTEAM 101S (micro:bit edition), map AI Camera ports, and program AIcode blocks.",
    resources: [
      { label: "AIcode Desktop Software Guide", type: "Software" },
      { label: "AISTEAM 101S Port & USB Map", type: "Reference" }
    ],
    modules: [
      {
        id: "ai-m1",
        title: "Module 1: Hardware & Port Mapping",
        lessons: [
          {
            id: "ai-1-0",
            code: "1.0",
            title: "micro:bit & Expansion Hub Setup",
            summary: "Seat the BBC micro:bit firmly into the top edge slot (0 1 2 3V GND) of the gray expansion hub.",
            tip: "Know the 3 USB ports: Hub USB = charging only; AI Camera USB-C = live video/color calibration; micro:bit micro-USB = uploading code via Download."
          },
          {
            id: "ai-1-1",
            code: "1.1",
            title: "AI Camera Port Mapping (P1 vs P2)",
            summary: "Connect the AI Camera flat cable to port P2 on the gray hub—this maps to \"top vision\" in AIcode (\"front vision\" maps to P1).",
            tip: "If the camera feed is blank in code, verify whether you plugged into P1 or P2."
          }
        ]
      },
      {
        id: "ai-m2",
        title: "Module 2: AIcode Blocks & Activity",
        lessons: [
          {
            id: "ai-2-0",
            code: "2.0",
            title: "Main, Repeat, Vision & Motion Blocks",
            summary: "Use Main to start, Repeat (with no number) as a forever loop, Motion -> Ordinary motor (green) for M1/M2, and Interaction for the 5x5 LED matrix.",
            tip: "Vision blocks return oval numbers—place them inside an Operate comparison block before putting them into an If block."
          },
          {
            id: "ai-2-1",
            code: "2.1",
            title: "Activity: Color-Tracking AI Bot",
            summary: "Calibrate a target color on the AI Camera over USB-C, then upload an AIcode program to the micro:bit that drives M1/M2 toward the target and shows an arrow on the 5x5 LED.",
            tip: "Test with wheels lifted first to verify M1 and M2 spin forward."
          }
        ]
      }
    ]
  }
];

var roadmapProgress = {};
var roadmapViewMode = "grid";
var roadmapSelectedLevel = "all";
var roadmapActiveCourseId = null;
var roadmapActiveLessonId = null;
var roadmapExpandedModules = {};
var roadmapLessonAnimation = null;

function roadmapEscape(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character];
  });
}

function roadmapLessons(course) {
  return course.modules.reduce(function (lessons, module) {
    return lessons.concat(module.lessons.map(function (lesson) {
      return {
        id: lesson.id,
        code: lesson.code,
        title: lesson.title,
        summary: lesson.summary,
        tip: lesson.tip,
        codeSnippet: lesson.codeSnippet,
        moduleId: module.id,
        moduleTitle: module.title
      };
    }));
  }, []);
}

function roadmapCourseStats(course) {
  var lessons = roadmapLessons(course);
  var completed = lessons.filter(function (lesson) {
    return roadmapProgress[lesson.id] === true;
  }).length;
  return {
    total: lessons.length,
    completed: completed,
    percent: lessons.length ? Math.round(completed / lessons.length * 100) : 0
  };
}

function roadmapOverallStats() {
  return ROADMAP_COURSES.reduce(function (stats, course) {
    var courseStats = roadmapCourseStats(course);
    stats.total += courseStats.total;
    stats.completed += courseStats.completed;
    return stats;
  }, { total: 0, completed: 0 });
}

function loadRoadmapProgress() {
  try {
    var stored = JSON.parse(window.localStorage.getItem(ROADMAP_PROGRESS_KEY) || "{}");
    if (stored && typeof stored === "object" && !Array.isArray(stored)) {
      Object.keys(stored).forEach(function (lessonId) {
        if (stored[lessonId] === true) roadmapProgress[lessonId] = true;
      });
    }
  } catch (error) {
    document.getElementById("roadmap-status").textContent =
      "Progress could not be loaded from this browser.";
  }
}

function saveRoadmapProgress() {
  try {
    window.localStorage.setItem(ROADMAP_PROGRESS_KEY, JSON.stringify(roadmapProgress));
    document.getElementById("roadmap-status").textContent = "Progress saved on this browser.";
  } catch (error) {
    document.getElementById("roadmap-status").textContent =
      "Progress changed, but could not be saved in this browser.";
  }
}

function renderRoadmapCatalog() {
  var search = document.getElementById("roadmap-search").value.trim().toLowerCase();
  var container = document.getElementById("roadmap-courses");
  var emptyState = document.getElementById("roadmap-empty-state");
  var filteredCourses = ROADMAP_COURSES.filter(function (course) {
    var searchable = (course.title + " " + course.description).toLowerCase();
    return (!search || searchable.indexOf(search) !== -1) &&
      (roadmapSelectedLevel === "all" || course.level === roadmapSelectedLevel);
  });
  var overall = roadmapOverallStats();

  document.getElementById("roadmap-overall-stats").textContent =
    overall.completed + " / " + overall.total + " lessons completed";
  container.classList.toggle("roadmap-list", roadmapViewMode === "list");
  document.getElementById("roadmap-grid-button").setAttribute(
    "aria-pressed", String(roadmapViewMode === "grid")
  );
  document.getElementById("roadmap-list-button").setAttribute(
    "aria-pressed", String(roadmapViewMode === "list")
  );
  document.querySelectorAll("[data-roadmap-level]").forEach(function (button) {
    button.setAttribute(
      "aria-pressed",
      String(button.getAttribute("data-roadmap-level") === roadmapSelectedLevel)
    );
  });
  emptyState.hidden = filteredCourses.length > 0;

  container.innerHTML = filteredCourses.map(function (course) {
    var stats = roadmapCourseStats(course);
    var theme = course.level === "Intermediate" ? "roadmap-banner-dark" : "roadmap-banner-gold";
    return [
      '<button class="roadmap-course-card" type="button" data-open-course="',
      roadmapEscape(course.id),
      '" aria-label="Open ',
      roadmapEscape(course.title),
      ', ',
      stats.total,
      ' lessons">',
      '<span class="roadmap-card-banner ',
      theme,
      '"><span class="roadmap-card-badges"><span class="roadmap-badge">',
      roadmapEscape(course.level),
      '</span><span class="roadmap-badge roadmap-version">',
      roadmapEscape(course.version),
      '</span></span><span class="roadmap-card-brand">MRSP-UCC Learning</span><span class="roadmap-card-symbol" aria-hidden="true">',
      roadmapEscape(course.symbol),
      '</span></span>',
      '<span class="roadmap-card-body"><span class="roadmap-card-kind">Course <span aria-hidden="true">·</span> Self-paced</span>',
      '<span class="roadmap-card-title">',
      roadmapEscape(course.title),
      '</span><span class="roadmap-card-description">',
      roadmapEscape(course.description),
      '</span><span class="roadmap-card-progress"><span>',
      stats.completed,
      "/",
      stats.total,
      ' lessons</span><span>',
      stats.percent,
      '%</span></span><span class="roadmap-progress-track"><span style="width:',
      stats.percent,
      '%"></span></span></span></button>'
    ].join("");
  }).join("");

  container.querySelectorAll("[data-open-course]").forEach(function (card) {
    card.addEventListener("click", function () {
      openRoadmapCourse(card.getAttribute("data-open-course"));
    });
  });
}

var roadmapCourseEntryCleanup = null;

function openRoadmapCourse(courseId) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === courseId; });
  if (!course) return;

  var lessons = roadmapLessons(course);
  roadmapActiveCourseId = course.id;
  roadmapActiveLessonId = lessons.length ? lessons[0].id : null;
  roadmapExpandedModules = {};
  if (course.modules.length) roadmapExpandedModules[course.modules[0].id] = true;

  document.getElementById("roadmap-catalog-view").hidden = true;
  document.getElementById("v-roadmap").classList.add("course-open");
  var courseView = document.getElementById("roadmap-course-view");
  courseView.hidden = false;
  document.getElementById("roadmap-outline-search").value = "";
  setRoadmapTab("outline");
  renderRoadmapCourse();
  setRoadmapSidebarExpanded(!roadmapCompactLayout.matches);
  startRoadmapCourseEntrance(courseView);
  window.scrollTo(0, 0);
  document.getElementById("roadmap-course-title").focus();
}

function startRoadmapCourseEntrance(courseView) {
  if (roadmapCourseEntryCleanup) roadmapCourseEntryCleanup();
  courseView.classList.remove("is-entering");

  var candidates = Array.prototype.slice.call(
    courseView.querySelectorAll(".roadmap-module, .roadmap-lesson-row, .roadmap-lesson")
  );
  var targets = candidates.filter(function (element) {
    return element.getClientRects().length > 0;
  });
  if (reduceMotion.matches || targets.length === 0) return;

  targets.forEach(function (element, index) {
    element.style.setProperty("--roadmap-entry-delay", index * 35 + "ms");
  });

  var remaining = targets.length;
  function onAnimationEnd(event) {
    if (event.target !== event.currentTarget ||
        event.animationName !== "roadmap-course-item-enter") return;
    event.currentTarget.removeEventListener("animationend", onAnimationEnd);
    event.currentTarget.removeEventListener("animationcancel", onAnimationCancel);
    event.currentTarget.style.removeProperty("--roadmap-entry-delay");
    remaining -= 1;
    if (remaining === 0) {
      courseView.classList.remove("is-entering");
      roadmapCourseEntryCleanup = null;
    }
  }
  function onAnimationCancel(event) {
    if (event.target === event.currentTarget && roadmapCourseEntryCleanup) {
      roadmapCourseEntryCleanup();
    }
  }
  roadmapCourseEntryCleanup = function () {
    courseView.classList.remove("is-entering");
    targets.forEach(function (element) {
      element.removeEventListener("animationend", onAnimationEnd);
      element.removeEventListener("animationcancel", onAnimationCancel);
      element.style.removeProperty("--roadmap-entry-delay");
    });
    roadmapCourseEntryCleanup = null;
  };
  targets.forEach(function (element) {
    element.addEventListener("animationend", onAnimationEnd);
    element.addEventListener("animationcancel", onAnimationCancel);
  });
  void courseView.offsetWidth;
  courseView.classList.add("is-entering");
}

function setRoadmapSidebarExpanded(expanded) {
  var button = document.getElementById("roadmap-mobile-sidebar-toggle");
  var content = document.getElementById("roadmap-sidebar-content");
  var outlineButton = document.getElementById("roadmap-mobile-outline-open");
  button.setAttribute("aria-expanded", String(expanded));
  content.hidden = roadmapCompactLayout.matches && !expanded;
  outlineButton.setAttribute("aria-expanded", String(expanded));
  outlineButton.hidden = expanded;
}

function syncRoadmapSidebarLayout() {
  if (roadmapActiveCourseId) {
    setRoadmapSidebarExpanded(!roadmapCompactLayout.matches);
  }
}

function closeRoadmapCourse() {
  if (roadmapCourseEntryCleanup) roadmapCourseEntryCleanup();
  roadmapActiveCourseId = null;
  roadmapActiveLessonId = null;
  document.getElementById("v-roadmap").classList.remove("course-open");
  document.getElementById("roadmap-course-view").hidden = true;
  document.getElementById("roadmap-catalog-view").hidden = false;
  renderRoadmapCatalog();
  window.scrollTo(0, 0);
  document.getElementById("roadmap-search").focus();
}

function setRoadmapTab(tab) {
  var outlineSelected = tab === "outline";
  document.getElementById("roadmap-outline-tab").setAttribute("aria-pressed", String(outlineSelected));
  document.getElementById("roadmap-resources-tab").setAttribute("aria-pressed", String(!outlineSelected));
  document.getElementById("roadmap-outline-panel").hidden = !outlineSelected;
  document.getElementById("roadmap-resources-panel").hidden = outlineSelected;
}

function renderRoadmapCourse() {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;

  document.getElementById("roadmap-course-title").textContent = course.title;
  document.getElementById("roadmap-course-level").textContent = course.level;
  document.getElementById("roadmap-course-version").textContent = course.version;
  document.getElementById("roadmap-resources").innerHTML = course.resources.map(function (resource) {
    return '<div class="roadmap-resource"><span>' + roadmapEscape(resource.label) +
      '</span><span class="roadmap-resource-type">' + roadmapEscape(resource.type) + "</span></div>";
  }).join("");
  renderRoadmapOutline(course);
  renderRoadmapLesson(course, false);
}

function renderRoadmapOutline(course) {
  var outlineSearch = document.getElementById("roadmap-outline-search").value.trim().toLowerCase();
  var modulesContainer = document.getElementById("roadmap-modules");
  modulesContainer.innerHTML = course.modules.map(function (module) {
    var matchingLessons = module.lessons.filter(function (lesson) {
      return !outlineSearch ||
        (lesson.code + " " + lesson.title).toLowerCase().indexOf(outlineSearch) !== -1;
    });
    if (outlineSearch && matchingLessons.length === 0) return "";

    var expanded = outlineSearch || !!roadmapExpandedModules[module.id];
    return [
      '<section class="roadmap-module" data-roadmap-module="',
      roadmapEscape(module.id),
      '"><h3><button class="roadmap-module-toggle" type="button" data-toggle-module="',
      roadmapEscape(module.id),
      '" aria-expanded="',
      String(!!expanded),
      '"><span>',
      roadmapEscape(module.title),
      '</span><span class="roadmap-module-percent"></span></button></h3><div class="roadmap-module-progress"><span></span></div><div class="roadmap-module-lessons"',
      expanded ? "" : " hidden",
      ">",
      matchingLessons.map(function (lesson) {
        var selected = lesson.id === roadmapActiveLessonId;
        var completed = roadmapProgress[lesson.id] === true;
        return [
          '<div class="roadmap-lesson-row',
          selected ? " is-active" : "",
          '"><button class="roadmap-lesson-select" type="button" data-select-lesson="',
          roadmapEscape(lesson.id),
          '" aria-current="',
          String(!!selected),
          '"><span class="roadmap-lesson-code">',
          roadmapEscape(lesson.code),
          '</span><span>',
          roadmapEscape(lesson.title),
          '</span></button><button class="roadmap-lesson-check',
          completed ? " is-complete" : "",
          '" type="button" data-complete-lesson="',
          roadmapEscape(lesson.id),
          '" aria-pressed="',
          String(!!completed),
          '" aria-label="',
          completed ? "Mark " + roadmapEscape(lesson.title) + " incomplete" : "Mark " + roadmapEscape(lesson.title) + " complete",
          '">',
          completed ? "✓" : "",
          "</button></div>"
        ].join("");
      }).join(""),
      "</div></section>"
    ].join("");
  }).join("");
  renderRoadmapCourseProgress(course);
}

function renderRoadmapCourseProgress(course) {
  var stats = roadmapCourseStats(course);
  document.getElementById("roadmap-course-progress-label").textContent =
    stats.percent + "% (" + stats.completed + "/" + stats.total + ")";
  document.getElementById("roadmap-course-progress-bar").style.width = stats.percent + "%";
  var activeCompleteButton = document.getElementById("roadmap-complete-button");
  if (roadmapActiveLessonId) {
    var activeLessonCompleted = roadmapProgress[roadmapActiveLessonId] === true;
    activeCompleteButton.textContent = activeLessonCompleted ? "✓ Completed" : "Mark complete";
    activeCompleteButton.setAttribute("aria-pressed", String(activeLessonCompleted));
  }

  course.modules.forEach(function (module) {
    var moduleElement = Array.prototype.find.call(
      document.querySelectorAll("#roadmap-modules .roadmap-module"),
      function (element) { return element.getAttribute("data-roadmap-module") === module.id; }
    );
    if (!moduleElement) return;

    var completedCount = module.lessons.filter(function (lesson) {
      return roadmapProgress[lesson.id] === true;
    }).length;
    var modulePercent = module.lessons.length
      ? Math.round(completedCount / module.lessons.length * 100)
      : 0;
    moduleElement.querySelector(".roadmap-module-percent").textContent = modulePercent + "%";
    moduleElement.querySelector(".roadmap-module-progress > span").style.width = modulePercent + "%";
    moduleElement.querySelectorAll("[data-complete-lesson]").forEach(function (button) {
      var lessonId = button.getAttribute("data-complete-lesson");
      var lesson = module.lessons.find(function (item) { return item.id === lessonId; });
      var completed = roadmapProgress[lessonId] === true;
      button.classList.toggle("is-complete", completed);
      button.setAttribute("aria-pressed", String(completed));
      button.setAttribute(
        "aria-label",
        completed ? "Mark " + lesson.title + " incomplete" : "Mark " + lesson.title + " complete"
      );
      button.textContent = completed ? "✓" : "";
    });
  });
}

function renderRoadmapLesson(course, animate) {
  var lessons = roadmapLessons(course);
  var activeIndex = lessons.findIndex(function (lesson) {
    return lesson.id === roadmapActiveLessonId;
  });
  if (activeIndex < 0 && lessons.length) {
    activeIndex = 0;
    roadmapActiveLessonId = lessons[0].id;
  }

  var lesson = lessons[activeIndex];
  var lessonTitle = document.getElementById("roadmap-lesson-title");
  var lessonCode = document.getElementById("roadmap-lesson-code");
  var completeButton = document.getElementById("roadmap-complete-button");
  var previousButton = document.getElementById("roadmap-previous-button");
  var nextButton = document.getElementById("roadmap-next-button");
  if (!lesson) {
    document.getElementById("roadmap-lesson-module").textContent = "";
    lessonCode.textContent = "";
    lessonTitle.textContent = "No lessons are available yet.";
    document.getElementById("roadmap-lesson-content").textContent = "";
    completeButton.hidden = true;
    previousButton.disabled = true;
    nextButton.disabled = true;
    return;
  }

  completeButton.hidden = false;
  document.getElementById("roadmap-lesson-module").textContent = lesson.moduleTitle;
  lessonCode.textContent = "Lesson " + lesson.code;
  lessonTitle.textContent = lesson.title;
  completeButton.textContent = roadmapProgress[lesson.id] === true
    ? "✓ Completed"
    : "Mark complete";
  completeButton.setAttribute("aria-pressed", String(roadmapProgress[lesson.id] === true));
  previousButton.disabled = activeIndex <= 0;
  nextButton.disabled = activeIndex >= lessons.length - 1;

  var lessonContent = "<p>" + roadmapEscape(lesson.summary) + "</p>";
  if (lesson.tip) {
    lessonContent += '<aside class="roadmap-tip"><strong>Beginners tip</strong><p>' +
      roadmapEscape(lesson.tip) + "</p></aside>";
  }
  if (lesson.codeSnippet) {
    lessonContent += "<pre><code>" + roadmapEscape(lesson.codeSnippet) + "</code></pre>";
  }
  document.getElementById("roadmap-lesson-content").innerHTML = lessonContent;

  if (roadmapLessonAnimation) {
    roadmapLessonAnimation.cancel();
    roadmapLessonAnimation = null;
  }
  if (animate && !reduceMotion.matches) {
    roadmapLessonAnimation = document.querySelector(".roadmap-lesson").animate(
      [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 200, easing: "cubic-bezier(.22,.78,.24,1)" }
    );
    roadmapLessonAnimation.onfinish = function () {
      roadmapLessonAnimation = null;
    };
  }
}

function selectRoadmapLesson(lessonId, animate, selectedFromOutline) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;
  var lessonExists = roadmapLessons(course).some(function (lesson) { return lesson.id === lessonId; });
  if (!lessonExists) return;

  roadmapActiveLessonId = lessonId;
  document.querySelectorAll("#roadmap-modules [data-select-lesson]").forEach(function (button) {
    var selected = button.getAttribute("data-select-lesson") === lessonId;
    button.setAttribute("aria-current", String(selected));
    button.closest(".roadmap-lesson-row").classList.toggle("is-active", selected);
  });
  renderRoadmapLesson(course, animate);

  if (selectedFromOutline && roadmapCompactLayout.matches) {
    setRoadmapSidebarExpanded(false);
    var lessonPanel = document.querySelector(".roadmap-lesson");
    document.getElementById("roadmap-lesson-title").focus({ preventScroll: true });
    lessonPanel.scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "start"
    });
  }
}

function toggleRoadmapLesson(lessonId) {
  if (roadmapProgress[lessonId] === true) delete roadmapProgress[lessonId];
  else roadmapProgress[lessonId] = true;
  saveRoadmapProgress();
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (course) renderRoadmapCourseProgress(course);
  renderRoadmapCatalog();
}

function moveRoadmapLesson(offset) {
  if (!roadmapActiveCourseId) return;
  var course = ROADMAP_COURSES.find(function (item) {
    return item.id === roadmapActiveCourseId;
  });
  var lessons = roadmapLessons(course);
  var activeIndex = lessons.findIndex(function (lesson) {
    return lesson.id === roadmapActiveLessonId;
  });
  var nextLesson = lessons[activeIndex + offset];
  if (!nextLesson) return;

  roadmapExpandedModules[nextLesson.moduleId] = true;
  var moduleElement = Array.prototype.find.call(
    document.querySelectorAll("#roadmap-modules .roadmap-module"),
    function (element) { return element.getAttribute("data-roadmap-module") === nextLesson.moduleId; }
  );
  if (moduleElement) {
    moduleElement.querySelector("[data-toggle-module]").setAttribute("aria-expanded", "true");
    moduleElement.querySelector(".roadmap-module-lessons").hidden = false;
  }
  selectRoadmapLesson(nextLesson.id, true, false);
  document.getElementById("roadmap-lesson-title").focus();
}

function initializeRoadmap() {
  loadRoadmapProgress();
  document.getElementById("roadmap-search").addEventListener("input", renderRoadmapCatalog);
  var modulesContainer = document.getElementById("roadmap-modules");
  modulesContainer.addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) return;
    var moduleButton = event.target.closest("[data-toggle-module]");
    var lessonButton = event.target.closest("[data-select-lesson]");
    var completeButton = event.target.closest("[data-complete-lesson]");
    if ((moduleButton || lessonButton || completeButton) && roadmapCourseEntryCleanup) {
      roadmapCourseEntryCleanup();
    }
    if (moduleButton && modulesContainer.contains(moduleButton)) {
      var moduleId = moduleButton.getAttribute("data-toggle-module");
      var expanded = moduleButton.getAttribute("aria-expanded") !== "true";
      roadmapExpandedModules[moduleId] = expanded;
      moduleButton.setAttribute("aria-expanded", String(expanded));
      moduleButton.closest(".roadmap-module").querySelector(".roadmap-module-lessons").hidden = !expanded;
    } else if (lessonButton && modulesContainer.contains(lessonButton)) {
      selectRoadmapLesson(lessonButton.getAttribute("data-select-lesson"), true, true);
    } else if (completeButton && modulesContainer.contains(completeButton)) {
      toggleRoadmapLesson(completeButton.getAttribute("data-complete-lesson"));
    }
  });
  document.querySelectorAll("[data-roadmap-level]").forEach(function (button) {
    button.addEventListener("click", function () {
      roadmapSelectedLevel = button.getAttribute("data-roadmap-level");
      renderRoadmapCatalog();
    });
  });
  document.getElementById("roadmap-grid-button").addEventListener("click", function () {
    roadmapViewMode = "grid";
    renderRoadmapCatalog();
  });
  document.getElementById("roadmap-list-button").addEventListener("click", function () {
    roadmapViewMode = "list";
    renderRoadmapCatalog();
  });
  document.getElementById("roadmap-back-button").addEventListener("click", closeRoadmapCourse);
  document.getElementById("roadmap-mobile-sidebar-toggle").addEventListener("click", function () {
    var expanded = this.getAttribute("aria-expanded") !== "true";
    setRoadmapSidebarExpanded(expanded);
  });
  document.getElementById("roadmap-mobile-outline-open").addEventListener("click", function () {
    setRoadmapSidebarExpanded(true);
    var toggleButton = document.getElementById("roadmap-mobile-sidebar-toggle");
    toggleButton.focus();
    toggleButton.scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "start"
    });
  });
  if (roadmapCompactLayout.addEventListener) {
    roadmapCompactLayout.addEventListener("change", syncRoadmapSidebarLayout);
  } else {
    roadmapCompactLayout.addListener(syncRoadmapSidebarLayout);
  }
  document.getElementById("roadmap-outline-tab").addEventListener("click", function () {
    setRoadmapTab("outline");
  });
  document.getElementById("roadmap-resources-tab").addEventListener("click", function () {
    setRoadmapTab("resources");
  });
  document.getElementById("roadmap-outline-search").addEventListener("input", function () {
    var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
    if (course) renderRoadmapOutline(course);
  });
  document.getElementById("roadmap-complete-button").addEventListener("click", function () {
    if (roadmapActiveLessonId) {
      toggleRoadmapLesson(roadmapActiveLessonId);
    }
  });
  document.getElementById("roadmap-previous-button").addEventListener("click", function () {
    moveRoadmapLesson(-1);
  });
  document.getElementById("roadmap-next-button").addEventListener("click", function () {
    moveRoadmapLesson(1);
  });
  renderRoadmapCatalog();
}

function route() {
  var h = (location.hash || "#home").slice(1);
  if (!document.getElementById("v-" + h)) h = "home";
  document.querySelectorAll(".view").forEach(function (v) { v.hidden = v.id !== "v-" + h; });
  var activeView = document.getElementById("v-" + h);
  if (!firstRoute) {
    activeView.classList.remove("view-enter");
    void activeView.offsetWidth;
    activeView.classList.add("view-enter");
  }
  document.querySelectorAll(".bar a").forEach(function (a) {
    if (a.getAttribute("href") === "#" + h) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  var heading = document.querySelector("#v-" + h + " h1");
  document.title = h === "home" ? HOME_TITLE : heading.textContent + " | MRSP-UCC";
  setMenu(false);
  window.scrollTo(0, 0);
  if (!firstRoute) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  firstRoute = false;
}
window.addEventListener("hashchange", route);
initializeRoadmap();
route();