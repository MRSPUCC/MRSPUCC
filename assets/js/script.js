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
    creator: "John Paul Magdaraog",
    symbol: "01",
    description: "Welcome to MRSP-UCC, how robots work, hardware vs. software, safety, breadboard connections, microcontrollers vs. microcomputers, and your first LED checkoff.",
    resources: [
      {"label":"HowStuffWorks: How Robots Work","type":"Article","url":"https://science.howstuffworks.com/robot.htm"},
      {"label":"GeeksforGeeks: Hardware vs Software","type":"Article","url":"https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hardware-and-software/"},
      {"label":"Origin-IC: Electronics Safety for Beginners","type":"Safety","url":"https://www.origin-ic.com/blog/electronics-safety-for-beginners/47596#heading-6"},
      {"label":"Seeed Studio: How to Use a Breadboard","type":"Tutorial","url":"https://www.seeedstudio.com/blog/2020/01/06/how-to-use-a-breadboard-wiring-circuit-and-arduino-interfacing/"},
      {"label":"Starter Kit Parts Inventory Checklist","type":"Checklist","jumpLessonId":"gs-4-2"},
      {"label":"Wokwi Free Arduino Simulator (No Kit Needed)","type":"Web Tool","url":"https://wokwi.com/"}
    ],
    modules: [
      {
        id: "gs-m1",
        title: "Module 1: Welcome to MRSP-UCC",
        lessons: [
          {
            id: "gs-1-0",
            code: "1.0",
            title: "Course Overview & How This Roadmap Works",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Welcome to the <strong>Mechatronics and Robotics Society of the Philippines — University of Caloocan City (MRSP-UCC)</strong>! Whether you just joined the College of Engineering or have been curious about building machines since high school, you are in the right place.</p>
                    <p>Robotics can feel intimidating when you open a 300-page textbook or see seniors wiring dozens of cables at once. We designed this <strong>Get Started</strong> course to remove that barrier. Instead of memorizing formulas before touching anything, this roadmap walks you through six structured, self-paced courses—starting right here with the core foundations.</p>
                    <div class="rounded-2xl bg-cream border border-stone-200 p-5 space-y-2.5">
                      <h4 class="font-extrabold text-sm text-ink">What You Will Learn in Get Started</h4>
                      <ul class="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
                        <li><strong>Module 1:</strong> How every robot senses, thinks, and acts—and how physical hardware works with software.</li>
                        <li><strong>Module 2:</strong> Lab safety rules, breadboard &amp; jumper wire connections, and microcontrollers vs. microcomputers.</li>
                        <li><strong>Module 3:</strong> Visual guide to common robotics components (LEDs, buzzers, HC-SR04, IR sensors, I2C LCD, servos, and motor drivers) and their pinouts.</li>
                        <li><strong>Module 4:</strong> Software setup, MRSP-UCC club skills, and your first LED circuit checkoff (with a browser simulator option).</li>
                      </ul>
                    </div>
                    <p>Use the <strong>Course Outline</strong> on the left to jump between lessons, check off each section as you finish, and click <strong>Next Module</strong> at the bottom when you're ready to move forward.</p>
                  </div>
                `
          },
          {
            id: "gs-1-1",
            code: "1.1",
            title: "How Every Robot Works",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>At first glance, a LEGO line follower, a competition Sumobot, and a factory robotic arm look completely different. Underneath, however, <a href="https://science.howstuffworks.com/robot.htm" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">every robot is built from the same core building blocks</a>: a <strong>power source</strong>, <strong>sensors</strong>, a <strong>computer/controller</strong>, and <strong>actuators</strong>.</p>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 sm:p-5">
                      <p class="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">The 3-Step Robot Loop</p>
                      <svg viewBox="0 0 640 130" class="w-full h-auto" role="img" aria-label="Sense Think Act robot loop diagram">
                        <rect x="10" y="20" width="170" height="86" rx="14" fill="#141619"/>
                        <text x="95" y="52" text-anchor="middle" fill="#F4C424" font-size="16" font-weight="800">1. SENSE</text>
                        <text x="95" y="74" text-anchor="middle" fill="#E7E5E4" font-size="11">Ultrasonic, IR, Color</text>
                        <text x="95" y="90" text-anchor="middle" fill="#A8A29E" font-size="10">Reads the environment</text>

                        <path d="M186 63 L222 63" stroke="#141619" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="222,57 234,63 222,69" fill="#141619"/>

                        <rect x="235" y="20" width="170" height="86" rx="14" fill="#F4C424"/>
                        <text x="320" y="52" text-anchor="middle" fill="#141619" font-size="16" font-weight="800">2. THINK</text>
                        <text x="320" y="74" text-anchor="middle" fill="#141619" font-size="11">Arduino / SPIKE / Pi</text>
                        <text x="320" y="90" text-anchor="middle" fill="#44403C" font-size="10">Runs your code logic</text>

                        <path d="M411 63 L447 63" stroke="#141619" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="447,57 459,63 447,69" fill="#141619"/>

                        <rect x="460" y="20" width="170" height="86" rx="14" fill="#FFFFFF" stroke="#D6D3D1" stroke-width="2"/>
                        <text x="545" y="52" text-anchor="middle" fill="#141619" font-size="16" font-weight="800">3. ACT</text>
                        <text x="545" y="74" text-anchor="middle" fill="#44403C" font-size="11">Motors, Servos, LEDs</text>
                        <text x="545" y="90" text-anchor="middle" fill="#78716C" font-size="10">Moves or shows output</text>
                      </svg>
                    </div>

                    <div class="space-y-3">
                      <h4 class="font-extrabold text-base text-ink">1. Power Source</h4>
                      <p>Robots need energy to move. Mobile club robots usually run on <strong>AA batteries or Li-Ion battery packs</strong>, while stationary or desktop prototypes can draw power directly from a USB cable or wall adapter.</p>

                      <h4 class="font-extrabold text-base text-ink">2. Sensors (Input)</h4>
                      <p>Sensors give a robot awareness of its surroundings. Ultrasonic sensors measure distance using sound waves, infrared (IR) sensors detect black lines on white tracks, and pressure or touch sensors tell a robotic gripper how tightly it is holding an object.</p>

                      <h4 class="font-extrabold text-base text-ink">3. Actuators &amp; End Effectors (Output)</h4>
                      <p>All robots have movable parts driven by <strong>actuators</strong>—usually electric DC motors, stepper motors, or servo motors wired to electrical circuits. Whatever tool is attached to the end (wheels, a Sumobot scoop, or a robotic claw) is called the <strong>end effector</strong>.</p>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-1-2",
            code: "1.2",
            title: "Hardware vs. Software: What Each Role Does",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Every robotic system depends on two halves working together: <strong>hardware</strong> and <strong>software</strong>. As explained in <a href="https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hardware-and-software/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">GeeksforGeeks: Hardware vs. Software</a>, hardware cannot perform any task without software instructions, and software cannot execute without physical hardware to run on.</p>

                    <div class="overflow-x-auto rounded-2xl border border-stone-200">
                      <table class="w-full text-left text-xs sm:text-sm">
                        <thead class="bg-ink text-gold">
                          <tr>
                            <th class="px-4 py-3 font-bold">Feature</th>
                            <th class="px-4 py-3 font-bold">Hardware</th>
                            <th class="px-4 py-3 font-bold">Software</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-stone-200 bg-white">
                          <tr>
                            <td class="px-4 py-3 font-semibold text-ink">What it is</td>
                            <td class="px-4 py-3">Physical parts you can touch (chassis, motors, sensors, Arduino, wires).</td>
                            <td class="px-4 py-3">Intangible programs and step-by-step instructions written in code.</td>
                          </tr>
                          <tr>
                            <td class="px-4 py-3 font-semibold text-ink">How it's made</td>
                            <td class="px-4 py-3">Manufactured, 3D-printed, laser-cut, or wired together.</td>
                            <td class="px-4 py-3">Developed using programming languages (C++, Python, Scratch).</td>
                          </tr>
                          <tr>
                            <td class="px-4 py-3 font-semibold text-ink">Wear &amp; issues</td>
                            <td class="px-4 py-3">Wears out over time, can loosen, overheat, or break on impact.</td>
                            <td class="px-4 py-3">Does not wear out physically, but can have logic bugs or glitches.</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div class="space-y-2">
                      <h4 class="font-extrabold text-base text-ink">Where Firmware Fits In</h4>
                      <p>In robotics, you'll also hear the word <strong>firmware</strong>. Firmware is software embedded directly onto a hardware chip (like the code you upload to an Arduino or micro:bit) so the robot remembers its instructions even after you unplug it from your laptop.</p>
                    </div>
                  </div>
                `
          }
        ]
      },
      {
        id: "gs-m2",
        title: "Module 2: Workshop Safety & Visual Hardware Guide",
        lessons: [
          {
            id: "gs-2-0",
            code: "2.0",
            title: "Safety Rules",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Working with low-voltage robotics kits (5V to 12V) is very safe when you follow basic lab habits—but careless wiring can still burn out expensive sensors, short-circuit batteries, or cause small burns. Following standard <a href="https://www.origin-ic.com/blog/electronics-safety-for-beginners/47596#heading-6" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">electronics safety practices</a> keeps both you and our club gear intact.</p>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">1. Always Disconnect Power First</h4>
                        <p class="text-xs sm:text-sm text-stone-600">Never plug, unplug, or adjust jumper wires while a USB cable or battery pack is connected. Power down first, wire second, then power up.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">2. Double-Check Polarity (VCC &amp; GND)</h4>
                        <p class="text-xs sm:text-sm text-stone-600">Reversing positive (<strong>VCC / 5V</strong>) and negative (<strong>GND</strong>) can overheat and permanently damage microcontrollers and sensors.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">3. Keep Your Workspace Dry &amp; Clear</h4>
                        <p class="text-xs sm:text-sm text-stone-600">No open water bottles near circuits, remove loose metal watches/rings, and keep spare wire clippings off the table so they don't short-circuit exposed pins.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">4. Wheels Up &amp; Heat Check</h4>
                        <p class="text-xs sm:text-sm text-stone-600">Prop your robot on a block during motor tests so it doesn't launch off the desk. If anything ever smells hot or feels warm, unplug power immediately.</p>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-2-1",
            code: "2.1",
            title: "Connections",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Before soldering anything permanently, robotics builders prototype on a <strong>solderless breadboard</strong>. As covered in <a href="https://www.seeedstudio.com/blog/2020/01/06/how-to-use-a-breadboard-wiring-circuit-and-arduino-interfacing/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">Seeed Studio's Breadboard Guide</a>, hidden metal clips underneath the plastic holes connect specific rows and columns together so you can plug components in and rearrange them in seconds.</p>

                    <div class="rounded-2xl bg-white border border-stone-200 p-4">
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                        <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2 text-center">
                          <img src="assets/components/breadboard.jpg" alt="Solderless Breadboard" class="w-full h-36 object-contain mx-auto rounded-lg" onerror="this.parentElement.style.display='none'">
                          <p class="text-[11px] font-bold text-ink mt-1.5">Solderless Breadboard</p>
                        </div>
                        <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2 text-center">
                          <img src="assets/components/jumper-wires.jpg" alt="Jumper Wires M-M M-F F-F" class="w-full h-36 object-contain mx-auto rounded-lg" onerror="this.parentElement.style.display='none'">
                          <p class="text-[11px] font-bold text-ink mt-1.5">Jumper Wires (M-M / M-F / F-F)</p>
                        </div>
                      </div>
                      <p class="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Visual Diagram: Breadboard Strips, LED Polarity &amp; Jumper Pins</p>
                      <svg viewBox="0 0 640 190" class="w-full h-auto" role="img" aria-label="Breadboard internal connections and LED polarity diagram">
                        <rect x="10" y="15" width="380" height="160" rx="12" fill="#FAF9F5" stroke="#D6D3D1" stroke-width="2"/>
                        <line x1="28" y1="36" x2="372" y2="36" stroke="#DC2626" stroke-width="3" stroke-dasharray="6,4"/>
                        <text x="18" y="40" fill="#DC2626" font-size="12" font-weight="800">+</text>
                        <line x1="28" y1="54" x2="372" y2="54" stroke="#2563EB" stroke-width="3" stroke-dasharray="6,4"/>
                        <text x="18" y="58" fill="#2563EB" font-size="12" font-weight="800">-</text>
                        <text x="200" y="28" text-anchor="middle" fill="#57534E" font-size="10" font-weight="700">Power Rails: Connected LENGTHWISE (left to right)</text>

                        <rect x="24" y="92" width="352" height="10" rx="3" fill="#E7E5E4"/>
                        <text x="200" y="100" text-anchor="middle" fill="#78716C" font-size="8" font-weight="700">CENTER GAP (separates top &amp; bottom)</text>

                        <g stroke="#16A34A" stroke-width="4" stroke-linecap="round">
                          <line x1="60" y1="68" x2="60" y2="86"/>
                          <line x1="90" y1="68" x2="90" y2="86"/>
                          <line x1="120" y1="68" x2="120" y2="86"/>
                          <line x1="150" y1="68" x2="150" y2="86"/>
                          <line x1="60" y1="108" x2="60" y2="128"/>
                          <line x1="90" y1="108" x2="90" y2="128"/>
                          <line x1="120" y1="108" x2="120" y2="128"/>
                          <line x1="150" y1="108" x2="150" y2="128"/>
                        </g>
                        <text x="275" y="122" text-anchor="middle" fill="#15803D" font-size="10" font-weight="700">Green strips = 5 holes connected</text>
                        <text x="275" y="135" text-anchor="middle" fill="#57534E" font-size="9">Plug parts across different columns!</text>

                        <line x1="28" y1="154" x2="372" y2="154" stroke="#141619" stroke-width="2" stroke-dasharray="4,4"/>
                        <text x="200" y="168" text-anchor="middle" fill="#57534E" font-size="9">Bottom Power Rail (- = GND)</text>

                        <rect x="410" y="15" width="220" height="160" rx="12" fill="#141619"/>
                        <text x="520" y="38" text-anchor="middle" fill="#F4C424" font-size="12" font-weight="800">LED &amp; Jumper Pins</text>
                        <path d="M475 82 C475 62, 505 62, 505 82 L505 92 L475 92 Z" fill="#EF4444"/>
                        <line x1="482" y1="92" x2="482" y2="132" stroke="#F4C424" stroke-width="3"/>
                        <line x1="498" y1="92" x2="498" y2="118" stroke="#A8A29E" stroke-width="3"/>
                        <text x="455" y="128" fill="#F4C424" font-size="9" font-weight="700">+ Long</text>
                        <text x="512" y="116" fill="#D6D3D1" font-size="9" font-weight="700">- Short</text>
                        <text x="520" y="152" text-anchor="middle" fill="#E7E5E4" font-size="9">Male = Pin out | Female = Socket hole</text>
                        <text x="520" y="165" text-anchor="middle" fill="#A8A29E" font-size="9">Long LED leg -> Pin + 220Ω | Short -> GND</text>
                      </svg>
                    </div>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2.5">
                      <h4 class="text-xs font-bold uppercase tracking-wider text-stone-500">Essential Wiring Terms</h4>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div class="bg-white rounded-xl p-3 border border-stone-200/80">
                          <span class="font-bold text-ink">VCC / 5V (Power In):</span>
                          <span class="text-stone-600"> Voltage Common Collector—the "+" wire that delivers electrical power to a sensor or LED.</span>
                        </div>
                        <div class="bg-white rounded-xl p-3 border border-stone-200/80">
                          <span class="font-bold text-ink">GND (Ground):</span>
                          <span class="text-stone-600"> The "-" return path back to the power source. Electricity requires a closed loop from VCC back to GND to flow.</span>
                        </div>
                        <div class="bg-white rounded-xl p-3 border border-stone-200/80">
                          <span class="font-bold text-ink">220Ω Resistor:</span>
                          <span class="text-stone-600"> Limits electrical current so an LED shines safely without burning out.</span>
                        </div>
                        <div class="bg-white rounded-xl p-3 border border-stone-200/80">
                          <span class="font-bold text-ink">M-M, M-F &amp; F-F Jumpers:</span>
                          <span class="text-stone-600"> <strong>Male (M)</strong> has a metal pin sticking out; <strong>Female (F)</strong> has a socket that slides onto header pins.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-2-2",
            code: "2.2",
            title: "Microcontrollers and Microcomputers",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Every robot needs a digital brain, and in robotics you will work with two main categories: <strong>microcontrollers (MCUs)</strong> and <strong>microcomputers (SBCs — Single-Board Computers)</strong>. Knowing the difference helps you pick the right board for every build.</p>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="assets/components/arduino-uno.png" alt="Arduino Uno" class="w-full h-28 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                        <p class="text-[11px] font-bold text-ink mt-1.5">Arduino Uno (MCU)</p>
                      </div>
                      <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="assets/components/esp32.jpg" alt="ESP32 Board" class="w-full h-28 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                        <p class="text-[11px] font-bold text-ink mt-1.5">ESP32 Wi-Fi/BT (MCU)</p>
                      </div>
                      <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="assets/components/raspberry-pi.jpg" alt="Raspberry Pi" class="w-full h-28 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                        <p class="text-[11px] font-bold text-ink mt-1.5">Raspberry Pi (SBC)</p>
                      </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2">
                        <h4 class="font-extrabold text-ink">Microcontrollers (MCUs)</h4>
                        <p class="text-xs sm:text-sm text-stone-600">Dedicated chips built to run <strong>one program in a fast, real-time loop</strong>. They have no desktop operating system—they boot in milliseconds and talk directly to sensors and motors.</p>
                        <ul class="list-disc pl-5 text-xs text-stone-700 space-y-1 pt-1">
                          <li><strong>Arduino Uno / Nano:</strong> The classic beginner board (C++), ideal for line followers, Sumobots, and breadboard prototypes.</li>
                          <li><strong>ESP32:</strong> Faster than Arduino with built-in <strong>Wi-Fi &amp; Bluetooth</strong> for wireless RC bots and IoT telemetry.</li>
                          <li><strong>BBC micro:bit (Felta AISTEAM):</strong> Beginner-friendly board with built-in 5x5 LEDs, buttons, and block/AI coding.</li>
                          <li><strong>LEGO SPIKE Prime Hub:</strong> Plug-and-play educational hub with Scratch blocks and built-in gyro.</li>
                          <li><strong>VEX Robotics (VEX IQ / VEX V5 Brain):</strong> Competition-grade robotics brain programmed in VEXcode (Blocks, Python, or C++) with smart motor &amp; sensor ports—great to know for national/international tournaments.</li>
                        </ul>
                      </div>

                      <div class="rounded-2xl bg-ink text-white p-4 space-y-2">
                        <h4 class="font-extrabold text-gold">Microcomputers (SBCs)</h4>
                        <p class="text-xs sm:text-sm text-stone-300">Full miniature computers with a CPU, RAM, HDMI, and USB ports that run an operating system like <strong>Linux (Raspberry Pi OS)</strong>. They handle heavy tasks that microcontrollers cannot.</p>
                        <ul class="list-disc pl-5 text-xs text-stone-300 space-y-1 pt-1">
                          <li><strong>Raspberry Pi (4 / 5 / Zero):</strong> Runs Python, OpenCV camera vision, AI object detection, and ROS (Robot Operating System).</li>
                          <li><strong>NVIDIA Jetson Nano:</strong> GPU-powered microcomputer used in advanced autonomous cars and real-time neural networks.</li>
                          <li><strong>Hybrid Robots:</strong> Competition robots often pair a <em>Raspberry Pi</em> (vision &amp; strategy) with an <em>Arduino</em> (fast motor control).</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-2-3",
            code: "2.3",
            title: "Quick Check: Safety & Wiring Mini-Quiz",
            summary: "Test your understanding of Module 2 before moving on to software setup and your first circuit checkoff:",
            quiz: [
              {
                "q": "1. Which wire is the return path back to the power source (-)?",
                "options": [
                  "VCC (5V)",
                  "GND (Ground)",
                  "SDA"
                ],
                "answerIndex": 1,
                "feedback": "Correct! GND (Ground) completes the electrical loop back to the board."
              },
              {
                "q": "2. What should you ALWAYS do before changing jumper wires on a breadboard?",
                "options": [
                  "Keep the battery plugged in",
                  "Unplug USB and battery power first",
                  "Touch the microcontroller chip"
                ],
                "answerIndex": 1,
                "feedback": "Correct! Unplugging power first prevents accidental short circuits."
              },
              {
                "q": "3. Which board is a full microcomputer capable of running Linux and OpenCV?",
                "options": [
                  "Arduino Uno",
                  "Raspberry Pi",
                  "ESP32"
                ],
                "answerIndex": 1,
                "feedback": "Correct! A Raspberry Pi runs a full operating system, while Arduino and ESP32 are microcontrollers."
              }
            ]
          }
        ]
      },
      {
        id: "gs-m3",
        title: "Module 3: Common Robotics Components & Pinouts",
        lessons: [
          {
            id: "gs-4-0",
            code: "4.0",
            title: "Output Parts: LEDs, 220Ω Resistors & Buzzers",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Before wiring circuits in C++ or Python, it helps to recognize the most common parts in your MRSP-UCC kit by sight and know what each pin does.</p>

                    <div class="rounded-2xl bg-white border border-stone-200 p-4">
                      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                        <div class="rounded-xl border border-stone-200 bg-cream p-2 text-center">
                          <img src="assets/components/led.png" alt="LED" class="w-full h-24 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                          <p class="text-[11px] font-bold text-ink mt-1">LED</p>
                        </div>
                        <div class="rounded-xl border border-stone-200 bg-cream p-2 text-center">
                          <img src="assets/components/resistor.jpg" alt="220 Ohm Resistor" class="w-full h-24 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                          <p class="text-[11px] font-bold text-ink mt-1">220Ω Resistor</p>
                        </div>
                        <div class="rounded-xl border border-stone-200 bg-cream p-2 text-center">
                          <img src="assets/components/buzzer.jpg" alt="Buzzer" class="w-full h-24 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                          <p class="text-[11px] font-bold text-ink mt-1">Buzzer</p>
                        </div>
                        <div class="rounded-xl border border-stone-200 bg-cream p-2 text-center">
                          <img src="assets/components/pushbutton.png" alt="Pushbutton" class="w-full h-24 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                          <p class="text-[11px] font-bold text-ink mt-1">Pushbutton</p>
                        </div>
                      </div>
                      <p class="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Visual Guide: LED, 220Ω Resistor &amp; Buzzer</p>
                      <svg viewBox="0 0 640 140" class="w-full h-auto" role="img" aria-label="LED resistor and buzzer component diagram">
                        <!-- LED -->
                        <rect x="10" y="10" width="190" height="120" rx="12" fill="#FAF9F5" stroke="#E7E5E4"/>
                        <text x="105" y="30" text-anchor="middle" fill="#141619" font-size="12" font-weight="800">LED (Light Output)</text>
                        <path d="M90 62 C90 42, 120 42, 120 62 L120 72 L90 72 Z" fill="#EF4444"/>
                        <line x1="97" y1="72" x2="97" y2="108" stroke="#141619" stroke-width="3"/>
                        <line x1="113" y1="72" x2="113" y2="96" stroke="#78716C" stroke-width="3"/>
                        <text x="72" y="106" fill="#DC2626" font-size="9" font-weight="700">+ Long</text>
                        <text x="122" y="96" fill="#57534E" font-size="9" font-weight="700">- Short</text>
                        <text x="105" y="122" text-anchor="middle" fill="#57534E" font-size="9">Long -> Pin | Short -> GND</text>

                        <!-- Resistor -->
                        <rect x="220" y="10" width="200" height="120" rx="12" fill="#FAF9F5" stroke="#E7E5E4"/>
                        <text x="320" y="30" text-anchor="middle" fill="#141619" font-size="12" font-weight="800">220Ω Resistor</text>
                        <line x1="250" y1="72" x2="390" y2="72" stroke="#78716C" stroke-width="3"/>
                        <rect x="285" y="58" width="70" height="28" rx="8" fill="#E7D3B0" stroke="#B49A70"/>
                        <rect x="296" y="58" width="7" height="28" fill="#DC2626"/>
                        <rect x="311" y="58" width="7" height="28" fill="#DC2626"/>
                        <rect x="326" y="58" width="7" height="28" fill="#78350F"/>
                        <rect x="342" y="58" width="5" height="28" fill="#D97706"/>
                        <text x="320" y="106" text-anchor="middle" fill="#57534E" font-size="9">No polarity (either way works)</text>
                        <text x="320" y="120" text-anchor="middle" fill="#57534E" font-size="9">Protects LEDs from burning out</text>

                        <!-- Buzzer -->
                        <rect x="440" y="10" width="190" height="120" rx="12" fill="#141619"/>
                        <text x="535" y="30" text-anchor="middle" fill="#F4C424" font-size="12" font-weight="800">Buzzer (Sound)</text>
                        <circle cx="535" cy="70" r="24" fill="#27272A" stroke="#52525B" stroke-width="2"/>
                        <circle cx="535" cy="70" r="6" fill="#141619"/>
                        <text x="520" y="58" fill="#F4C424" font-size="11" font-weight="800">+</text>
                        <text x="535" y="110" text-anchor="middle" fill="#E7E5E4" font-size="9">Active: 5V = Beep</text>
                        <text x="535" y="122" text-anchor="middle" fill="#A8A29E" font-size="9">Passive: tone() plays notes</text>
                      </svg>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div class="rounded-xl bg-cream border border-stone-200 p-3.5">
                        <p class="font-bold text-ink">Active vs. Passive Buzzer</p>
                        <p class="text-stone-600 mt-1">An <strong>Active Buzzer</strong> beeps as soon as you send <code class="font-mono">HIGH</code> (5V). A <strong>Passive Buzzer</strong> needs Arduino's <code class="font-mono">tone(pin, freq)</code> command and can play melodies.</p>
                      </div>
                      <div class="rounded-xl bg-cream border border-stone-200 p-3.5">
                        <p class="font-bold text-ink">Pushbutton (4-Leg Tactile Switch)</p>
                        <p class="text-stone-600 mt-1">Connect two diagonal legs: one to an Arduino digital pin (<code class="font-mono">INPUT_PULLUP</code>) and the other to <code class="font-mono">GND</code>.</p>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-4-1",
            code: "4.1",
            title: "Sensors: HC-SR04 Ultrasonic & IR Line Sensor",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Sensors are your robot's eyes. Here are the two most common sensors you will use in MRSP-UCC workshops and competitions:</p>

                    <div class="rounded-2xl bg-white border border-stone-200 p-4">
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                        <div class="rounded-xl border border-stone-200 bg-cream p-2.5 text-center">
                          <img src="assets/components/hc-sr04.png" alt="HC-SR04 Ultrasonic Sensor" class="w-full h-32 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                          <p class="text-[11px] font-bold text-ink mt-1">HC-SR04 Ultrasonic Sensor</p>
                        </div>
                        <div class="rounded-xl border border-stone-200 bg-cream p-2.5 text-center">
                          <img src="assets/components/ir-sensor.jpg" alt="IR Line / Obstacle Sensor" class="w-full h-32 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                          <p class="text-[11px] font-bold text-ink mt-1">IR Line / Obstacle Sensor</p>
                        </div>
                      </div>
                      <p class="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Visual Guide: HC-SR04 &amp; IR Sensor Pinouts</p>
                      <svg viewBox="0 0 640 155" class="w-full h-auto" role="img" aria-label="HC-SR04 ultrasonic and IR line sensor pinout diagrams">
                        <!-- HC-SR04 -->
                        <rect x="10" y="10" width="300" height="135" rx="12" fill="#FAF9F5" stroke="#E7E5E4"/>
                        <text x="160" y="30" text-anchor="middle" fill="#141619" font-size="12" font-weight="800">HC-SR04 Ultrasonic Sensor</text>
                        <rect x="65" y="42" width="190" height="64" rx="8" fill="#1D4ED8"/>
                        <circle cx="110" cy="74" r="22" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="2"/>
                        <circle cx="110" cy="74" r="14" fill="#374151"/>
                        <circle cx="210" cy="74" r="22" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="2"/>
                        <circle cx="210" cy="74" r="14" fill="#374151"/>
                        <!-- 4 pins -->
                        <g fill="#F4C424" font-size="9" font-weight="700" text-anchor="middle">
                          <rect x="128" y="106" width="4" height="14" fill="#A8A29E"/><text x="130" y="132" fill="#141619">VCC</text>
                          <rect x="148" y="106" width="4" height="14" fill="#A8A29E"/><text x="150" y="132" fill="#141619">TRIG</text>
                          <rect x="168" y="106" width="4" height="14" fill="#A8A29E"/><text x="170" y="132" fill="#141619">ECHO</text>
                          <rect x="188" y="106" width="4" height="14" fill="#A8A29E"/><text x="190" y="132" fill="#141619">GND</text>
                        </g>

                        <!-- IR Sensor -->
                        <rect x="330" y="10" width="300" height="135" rx="12" fill="#141619"/>
                        <text x="480" y="30" text-anchor="middle" fill="#F4C424" font-size="12" font-weight="800">IR Obstacle / Line Sensor</text>
                        <rect x="395" y="45" width="170" height="52" rx="8" fill="#1E293B" stroke="#475569"/>
                        <!-- IR LEDs -->
                        <circle cx="412" cy="62" r="7" fill="#E5E7EB"/>
                        <circle cx="412" cy="80" r="7" fill="#111827" stroke="#6B7280"/>
                        <!-- Blue potentiometer -->
                        <rect x="465" y="58" width="24" height="24" rx="4" fill="#2563EB"/>
                        <circle cx="477" cy="70" r="7" fill="#93C5FD"/>
                        <text x="477" y="114" text-anchor="middle" fill="#D6D3D1" font-size="9">Turn blue knob to adjust range</text>
                        <text x="480" y="130" text-anchor="middle" fill="#F4C424" font-size="9" font-weight="700">Pins: VCC (5V) | GND | OUT (D0)</text>
                      </svg>
                    </div>

                    <div class="overflow-x-auto rounded-2xl border border-stone-200">
                      <table class="w-full text-left text-xs sm:text-sm">
                        <thead class="bg-cream text-ink border-b border-stone-200">
                          <tr><th class="px-4 py-2.5 font-bold">Sensor</th><th class="px-4 py-2.5 font-bold">Purpose</th><th class="px-4 py-2.5 font-bold">Key Pins</th></tr>
                        </thead>
                        <tbody class="divide-y divide-stone-200 bg-white">
                          <tr><td class="px-4 py-2.5 font-semibold">HC-SR04 Ultrasonic</td><td class="px-4 py-2.5">Measures distance (2 cm – 400 cm) with sound waves.</td><td class="px-4 py-2.5 font-mono text-xs">VCC, TRIG, ECHO, GND</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">IR Line / Obstacle</td><td class="px-4 py-2.5">Detects black tape vs. white floor or nearby objects.</td><td class="px-4 py-2.5 font-mono text-xs">VCC, GND, OUT (DO)</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-4-2",
            code: "4.2",
            title: "Displays & Actuators: I2C LCD, Servos & L298N",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Finally, here are the parts that show information or make your robot physically move:</p>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                      <div class="rounded-xl border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="assets/components/i2c-lcd.jpg" alt="16x2 I2C LCD" class="w-full h-28 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                        <p class="text-[11px] font-bold text-ink mt-1">16x2 I2C LCD</p>
                      </div>
                      <div class="rounded-xl border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="assets/components/servo-motor.jpg" alt="Servo Motor" class="w-full h-28 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                        <p class="text-[11px] font-bold text-ink mt-1">Servo Motor</p>
                      </div>
                      <div class="rounded-xl border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="assets/components/l298n.jpg" alt="L298N Motor Driver" class="w-full h-28 object-contain mx-auto" onerror="this.parentElement.style.display='none'">
                        <p class="text-[11px] font-bold text-ink mt-1">L298N Motor Driver</p>
                      </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs sm:text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1.5">
                        <h4 class="font-extrabold text-ink">16x2 I2C LCD Display</h4>
                        <p class="text-xs text-stone-600">A blue/green screen that prints 2 rows of 16 characters. The black <strong>I2C backpack</strong> on the back reduces 16 wires down to just 4:</p>
                        <p class="font-mono text-[11px] bg-white p-2 rounded-lg border border-stone-200">GND -> GND | VCC -> 5V<br>SDA -> A4  | SCL -> A5</p>
                      </div>

                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1.5">
                        <h4 class="font-extrabold text-ink">Servo Motor (SG90 / MG996R)</h4>
                        <p class="text-xs text-stone-600">Rotates to an exact angle (0° to 180°) for grippers or steering. Uses a 3-wire flat plug:</p>
                        <p class="font-mono text-[11px] bg-white p-2 rounded-lg border border-stone-200">Brown/Black -> GND<br>Red -> 5V | Orange -> Pin</p>
                      </div>

                      <div class="rounded-2xl bg-ink text-white p-4 space-y-1.5">
                        <h4 class="font-extrabold text-gold">L298N Motor Driver</h4>
                        <p class="text-xs text-stone-300"><strong>Never plug a DC motor directly into an Arduino pin!</strong> Motors pull too much current and will damage the board. The red L298N module takes battery power and safely drives 2 DC motors.</p>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-4-3",
            code: "4.3",
            title: "Quick Check: Component & Pinout Quiz",
            summary: "Test whether you can match each common robotics component to its job and pins:",
            quiz: [
              {
                "q": "1. Which 4 pins are on the back of a 16x2 I2C LCD module?",
                "options": [
                  "VCC, TRIG, ECHO, GND",
                  "GND, VCC, SDA, SCL",
                  "M1, M2, ENA, ENB"
                ],
                "answerIndex": 1,
                "feedback": "Correct! I2C uses GND, VCC, SDA (A4 on Uno), and SCL (A5 on Uno)."
              },
              {
                "q": "2. Why do we need an L298N Motor Driver instead of plugging DC motors straight into Arduino pins?",
                "options": [
                  "DC motors pull too much current and can burn out Arduino pins",
                  "Arduino pins only output sound",
                  "L298N makes the robot lighter"
                ],
                "answerIndex": 0,
                "feedback": "Correct! Motor drivers safely handle high battery current for motors."
              },
              {
                "q": "3. On a 3-wire Servo Motor, which color wire is usually GND (-)?",
                "options": [
                  "Orange / Yellow",
                  "Red",
                  "Brown / Black"
                ],
                "answerIndex": 2,
                "feedback": "Correct! Brown/Black is GND, Red is 5V, and Orange/Yellow is the control signal."
              }
            ]
          }
        ]
      },
      {
        id: "gs-m4",
        title: "Module 4: Software Setup, Club Skills & Checkoff",
        lessons: [
          {
            id: "gs-3-0",
            code: "3.0",
            title: "Software, Drivers & COM Ports Explained",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Before your laptop can send code to a robot, it needs two things: an <strong>IDE (Integrated Development Environment)</strong> where you write code, and—for boards like Arduino—a <strong>USB Driver</strong> so your operating system recognizes the board.</p>
                    <p>When you plug in an Arduino, it appears in the Arduino IDE under a numbered <strong>COM Port</strong> (such as <code class="px-1.5 py-0.5 rounded bg-stone-100 text-xs font-mono">COM3</code> on Windows or <code class="px-1.5 py-0.5 rounded bg-stone-100 text-xs font-mono">/dev/ttyUSB0</code> on Linux). Many affordable Arduino clones use a <strong>CH340</strong> USB chip; if your port doesn't show up, installing the CH340 driver fixes it immediately.</p>

                    <div class="overflow-x-auto rounded-2xl border border-stone-200">
                      <table class="w-full text-left text-xs sm:text-sm">
                        <thead class="bg-cream text-ink border-b border-stone-200">
                          <tr>
                            <th class="px-4 py-2.5 font-bold">Course</th>
                            <th class="px-4 py-2.5 font-bold">Software / Tool Needed</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-stone-200 bg-white">
                          <tr><td class="px-4 py-2.5 font-semibold">C++ for Beginners</td><td class="px-4 py-2.5">Arduino IDE (+ CH340 driver if using a clone board)</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">Python for Beginners</td><td class="px-4 py-2.5">Python 3 + Visual Studio Code</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">SPIKE Prime</td><td class="px-4 py-2.5">LEGO Education SPIKE App</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">AutoCAD for Beginners</td><td class="px-4 py-2.5">Autodesk AutoCAD (free Student License)</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">Felta: AI Steam 101S</td><td class="px-4 py-2.5">AIcode Desktop Software</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-3-1",
            code: "3.1",
            title: "Skills You Will Gain in MRSP-UCC",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>A great robotics builder isn't limited to just one narrow task. As you move through MRSP-UCC's workshops and roadmap courses, you will develop a complete set of real-world engineering skills across hardware, software, and teamwork:</p>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Robotics &amp; Mechatronics</h4>
                        <p class="text-xs text-stone-600">Integrating sensors, actuators, drivetrains, and microcontrollers into complete working machines.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Automation &amp; Control</h4>
                        <p class="text-xs text-stone-600">Programming autonomous decision loops, line-following logic, obstacle avoidance, and PID tuning.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Technicals &amp; Electronics</h4>
                        <p class="text-xs text-stone-600">Breadboard prototyping, circuit debugging, multimeter testing, soldering, and safe battery management.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Design (2D &amp; 3D CAD)</h4>
                        <p class="text-xs text-stone-600">Drafting custom chassis plates, brackets, and mounts for laser cutting and 3D printing.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Embedded Programming &amp; AI</h4>
                        <p class="text-xs text-stone-600">Writing firmware in blocks, C++, and Python—and using AI cameras for color and object tracking.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Documentation &amp; Competition Prep</h4>
                        <p class="text-xs text-stone-600">Troubleshooting under time pressure, collaborating in build teams, and maintaining clean project logs.</p>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-3-2",
            code: "3.2",
            title: "Activity: Your First LED Circuit & Kit Checkoff",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Before finishing <strong>Get Started</strong>, let's build the "Hello World" of robotics: blinking an external LED safely! Why do we need a <strong>220Ω resistor</strong>? An Arduino pin outputs 5V, which pushes too much electrical current through a bare LED and can burn it out. Placing a 220Ω resistor in series acts like a current speed bump.</p>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2 text-xs sm:text-sm">
                      <h4 class="font-extrabold text-ink">Step-by-Step Wiring Guide</h4>
                      <ol class="list-decimal pl-5 space-y-1.5 text-stone-700">
                        <li>Unplug your USB cable so the board has zero power.</li>
                        <li>Plug the LED into two different columns on your breadboard (remember: <strong>Long leg = + Anode</strong>, <strong>Short leg = - Cathode</strong>).</li>
                        <li>Connect one leg of the <strong>220Ω resistor</strong> to the same column as the LED's <strong>long leg (+)</strong>, and the other resistor leg into a separate empty column.</li>
                        <li>Use a jumper wire to connect that resistor column to <strong>Arduino Pin 13</strong>.</li>
                        <li>Use a black jumper wire to connect the LED's <strong>short leg (-)</strong> column to <strong>GND</strong> on the Arduino.</li>
                        <li>Plug in USB and upload the blink code below!</li>
                      </ol>
                    </div>

                    <div class="rounded-2xl bg-gold/15 border border-gold/40 p-4 space-y-2 text-xs sm:text-sm">
                      <p class="font-bold text-ink">No Physical Kit at Home Yet? Test It Virtually (2 mins)</p>
                      <p class="text-stone-700">Open <a href="https://wokwi.com/projects/new/arduino-uno" target="_blank" rel="noopener noreferrer" class="underline font-bold text-ink">Wokwi Arduino Simulator</a> or <a href="https://www.tinkercad.com/circuits" target="_blank" rel="noopener noreferrer" class="underline font-bold text-ink">Tinkercad Circuits</a>, add an Arduino Uno + LED + 220Ω resistor using the exact same steps above, paste the code below, and click <strong>Start Simulation</strong>.</p>
                    </div>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2.5 text-xs">
                      <p class="font-bold text-ink text-sm">Physical Starter Kit Inventory Checklist (For Org Meetups)</p>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> Microcontroller (Arduino Uno/Nano, micro:bit, or SPIKE Hub)</label>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> Data-capable USB cable (tested &amp; recognized by laptop)</label>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> Breadboard + M-M &amp; M-F Jumper Wires</label>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> LEDs + 220Ω Resistors</label>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> At least 1 Sensor (HC-SR04 Ultrasonic, IR, or Color Sensor)</label>
                    </div>
                  </div>
                `,
            codeSnippet: `// Blink External LED on Pin 13
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH); // Turn LED ON
  delay(500);             // Wait 0.5 seconds
  digitalWrite(13, LOW);  // Turn LED OFF
  delay(500);             // Wait 0.5 seconds
}`
          },
          {
            id: "gs-3-3",
            code: "3.3",
            title: "Further Readings & References",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Want to dive deeper into any topic from <strong>Get Started</strong>? Explore the official reference articles used to build this course:</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <a href="https://science.howstuffworks.com/robot.htm" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">HowStuffWorks: How Robots Work ↗</p>
                        <p class="text-xs text-stone-600">Deep dive into actuators, sensors, power sources, and end effectors.</p>
                      </a>
                      <a href="https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hardware-and-software/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">GeeksforGeeks: Hardware vs. Software ↗</p>
                        <p class="text-xs text-stone-600">Full comparison of physical hardware and intangible software systems.</p>
                      </a>
                      <a href="https://www.origin-ic.com/blog/electronics-safety-for-beginners/47596#heading-6" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">Origin-IC: Electronics Safety Guide ↗</p>
                        <p class="text-xs text-stone-600">Essential lab safety habits for beginners working with circuits.</p>
                      </a>
                      <a href="https://www.seeedstudio.com/blog/2020/01/06/how-to-use-a-breadboard-wiring-circuit-and-arduino-interfacing/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">Seeed Studio: Breadboard &amp; Arduino Guide ↗</p>
                        <p class="text-xs text-stone-600">Visual walkthrough of breadboard buses, strips, and prototyping.</p>
                      </a>
                    </div>
                  </div>
                `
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
    creator: "John Paul Magdaraog",
    symbol: "C++",
    description: "Complete beginner C++ & Arduino course: syntax, debugging, variables, operators, if/else, loops, arrays, functions, and hardware I/O.",
    resources: [
      {"label":"Cisco NetAcad: C++ Essentials 1","type":"Course","url":"https://www.netacad.com/launch?id=6259a36a-b5e4-4d8f-81b0-a1d1ed4ee8c7&tab=curriculum&view=52d33cbe-33d7-5b45-af0c-a00f5500cf03"},
      {"label":"CodeBeauty: C++ for Beginners (YouTube Playlist)","type":"Video","url":"https://www.youtube.com/playlist?list=PL43pGnjiVwgQHLPnuH9ch-LhZdwckM8Tq"},
      {"label":"LearnCpp.com: Free Modern C++ Tutorials","type":"Guide","url":"https://www.learncpp.com/"},
      {"label":"Arduino Language Reference","type":"Docs","url":"https://docs.arduino.cc/language-reference/"},
      {"label":"Wokwi Arduino Simulator (Test Code Online)","type":"Web Tool","url":"https://wokwi.com/projects/new/arduino-uno"}
    ],
    modules: [
      {
        id: "cpp-m1",
        title: "Module 1: C++ Basics, Syntax & Debugging",
        lessons: [
          {
            id: "cpp-1-0",
            code: "1.0",
            title: "Course Overview & Why C++ for Robotics",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Welcome to <strong>C++ for Beginners</strong>! If you have never written a single line of code before, you are in the right place. This course is built to teach you C++ from the ground up—not just memorizing syntax, but understanding <em>why</em> every symbol exists and how it controls real motors and sensors.</p>
                    <p>Why do robotics teams like MRSP-UCC use <strong>C++</strong>? Microcontrollers such as Arduino, ESP32, and VEX V5 have limited memory and need fast, split-second timing to react to obstacles or follow a line. C++ gives you direct hardware speed while staying structured and reusable.</p>
                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2 text-sm">
                      <h4 class="font-extrabold text-ink">What You Will Master in 4 Modules</h4>
                      <ul class="list-disc pl-5 space-y-1 text-stone-700">
                        <li><strong>Module 1:</strong> Compilation, C++ syntax rules (<code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">;</code>, <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">{}</code>, comments), and debugging with the Serial Monitor.</li>
                        <li><strong>Module 2:</strong> Variables, <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">const</code>, math &amp; logical operators (<code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">&amp;&amp;</code>, <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">||</code>), <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">if/else</code>, and <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">switch</code>.</li>
                        <li><strong>Module 3:</strong> Loops (<code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">for</code>, <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">while</code>), Arrays (for multi-sensor bots), and Functions with return values.</li>
                        <li><strong>Module 4:</strong> Digital/Analog I/O, buttons with <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">INPUT_PULLUP</code>, HC-SR04 + I2C LCD wiring, and the <strong>Smart Proximity Alert</strong> challenge.</li>
                      </ul>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-1-1",
            code: "1.1",
            title: "Natural Language, Machine Language & Compilation",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Humans communicate using <strong>natural languages</strong> like English or Filipino—full of context and flexible grammar. Computers, however, only understand <strong>machine language</strong>: pure binary (<code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">0</code>s and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">1</code>s) representing electrical ON and OFF pulses inside a chip.</p>
                    <p>To bridge that gap, we write instructions in a <strong>high-level programming language</strong> like C++. You write human-readable source code (such as <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">robot.ino</code>), and a translator program called a <strong>compiler</strong> checks your code for grammar mistakes and converts it into machine code your Arduino can execute.</p>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 sm:p-5">
                      <p class="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">How Compilation Works</p>
                      <svg viewBox="0 0 640 120" class="w-full h-auto" role="img" aria-label="C++ compilation flow diagram">
                        <rect x="10" y="20" width="165" height="78" rx="14" fill="#FFFFFF" stroke="#D6D3D1" stroke-width="2"/>
                        <text x="92" y="50" text-anchor="middle" fill="#141619" font-size="14" font-weight="800">Source Code</text>
                        <text x="92" y="70" text-anchor="middle" fill="#57534E" font-size="11">robot.cpp / .ino</text>

                        <path d="M181 59 L221 59" stroke="#141619" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="221,53 233,59 221,65" fill="#141619"/>

                        <rect x="235" y="20" width="170" height="78" rx="14" fill="#F4C424"/>
                        <text x="320" y="50" text-anchor="middle" fill="#141619" font-size="14" font-weight="800">Compiler</text>
                        <text x="320" y="70" text-anchor="middle" fill="#44403C" font-size="11">Checks syntax &amp; translates</text>

                        <path d="M411 59 L451 59" stroke="#141619" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="451,53 463,59 451,65" fill="#141619"/>

                        <rect x="465" y="20" width="165" height="78" rx="14" fill="#141619"/>
                        <text x="547" y="50" text-anchor="middle" fill="#F4C424" font-size="14" font-weight="800">Machine Code</text>
                        <text x="547" y="70" text-anchor="middle" fill="#E7E5E4" font-size="11">10110010... (Runs!)</text>
                      </svg>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-1-2",
            code: "1.2",
            title: "C++ Grammar: Semicolons, Braces & Comments",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Every language has punctuation rules, and C++ is strict about four symbols. Almost 90% of beginner compiler errors happen because one of these was missed:</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">1. Semicolon (<code class="font-mono">;</code>)</h4>
                        <p class="text-stone-600">Acts like a period at the end of a sentence. Every instruction line must end with <code class="font-mono">;</code>.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">2. Curly Braces (<code class="font-mono">{ }</code>)</h4>
                        <p class="text-stone-600">Group lines of code together into blocks (like inside <code class="font-mono">setup()</code>, <code class="font-mono">loop()</code>, or an <code class="font-mono">if</code> block).</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">3. Comments (<code class="font-mono">//</code> and <code class="font-mono">/* */</code>)</h4>
                        <p class="text-stone-600">Notes for humans that the compiler completely ignores. Use <code class="font-mono">//</code> for one line or <code class="font-mono">/* ... */</code> for multiple lines.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">4. Case Sensitivity</h4>
                        <p class="text-stone-600"><code class="font-mono">ledPin</code> and <code class="font-mono">ledpin</code> are two completely different names in C++. Capitalization matters!</p>
                      </div>
                    </div>
                  </div>
                `,
            codeSnippet: `/*
  Multi-line comment:
  First Arduino C++ sketch
*/
void setup() {            // Opening brace starts the block
  pinMode(13, OUTPUT);    // Ends with a semicolon ;
}                         // Closing brace ends the block

void loop() {
  digitalWrite(13, HIGH);
}`
          },
          {
            id: "cpp-1-3",
            code: "1.3",
            title: "Standard C++ vs. Arduino & Serial Debugging",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>When you watch standard C++ tutorials (like CodeBeauty's playlist), programs start in <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">int main()</code> and print text with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">std::cout</code>. On an Arduino, the exact same C++ rules apply—except Arduino gives you <strong><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">setup()</code></strong> (runs once) and <strong><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">loop()</code></strong> (repeats forever).</p>
                    <p>How do you see what your robot is "thinking" if it has no monitor? Use the <strong>Serial Monitor</strong>! By calling <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Serial.begin(9600);</code> in <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">setup()</code>, your Arduino sends live text and sensor numbers over the USB cable right to your laptop screen.</p>
                  </div>
                `,
            codeSnippet: `// --- STANDARD C++ (PC Console) ---
#include <iostream>
int main() {
  std::cout << "Hello MRSP-UCC!" << std::endl;
  return 0;
}

// --- ARDUINO C++ (Robot + Serial Monitor) ---
void setup() {
  Serial.begin(9600);              // Start USB text link at 9600 baud
  Serial.println("Robot booted!"); // Prints with a new line
}
void loop() {
  Serial.println("Scanning...");
  delay(1000);
}`
          }
        ]
      },
      {
        id: "cpp-m2",
        title: "Module 2: Variables, Operators & Decisions",
        lessons: [
          {
            id: "cpp-2-0",
            code: "2.0",
            title: "Variables, Data Types & Constants (const)",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>A <strong>variable</strong> is a labeled box in memory that stores data your robot uses—like motor speed or sensor distance. Because C++ is a <em>statically typed</em> language, you must tell the compiler what kind of data the box holds when you create it.</p>
                    <p>If a number should <strong>never change</strong> while the robot runs (like which pin your LED is plugged into), add the keyword <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">const</code> in front of it so you can't accidentally overwrite it later.</p>

                    <div class="overflow-x-auto rounded-2xl border border-stone-200">
                      <table class="w-full text-left text-xs sm:text-sm">
                        <thead class="bg-ink text-gold">
                          <tr>
                            <th class="px-4 py-2.5 font-bold">Type</th>
                            <th class="px-4 py-2.5 font-bold">What It Stores</th>
                            <th class="px-4 py-2.5 font-bold">Robotics Example</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-stone-200 bg-white">
                          <tr><td class="px-4 py-2.5 font-mono font-bold">int</td><td class="px-4 py-2.5">Whole numbers (no decimals)</td><td class="px-4 py-2.5 font-mono text-xs">int motorSpeed = 180;</td></tr>
                          <tr><td class="px-4 py-2.5 font-mono font-bold">float</td><td class="px-4 py-2.5">Decimal numbers</td><td class="px-4 py-2.5 font-mono text-xs">float batteryVolts = 7.42;</td></tr>
                          <tr><td class="px-4 py-2.5 font-mono font-bold">bool</td><td class="px-4 py-2.5">true or false (1 or 0)</td><td class="px-4 py-2.5 font-mono text-xs">bool lineDetected = true;</td></tr>
                          <tr><td class="px-4 py-2.5 font-mono font-bold">char</td><td class="px-4 py-2.5">Single letter/symbol</td><td class="px-4 py-2.5 font-mono text-xs">char dir = 'F';</td></tr>
                          <tr><td class="px-4 py-2.5 font-mono font-bold">const int</td><td class="px-4 py-2.5">Read-only pin number</td><td class="px-4 py-2.5 font-mono text-xs">const int ledPin = 13;</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-2-1",
            code: "2.1",
            title: "Math, Comparison & Logical Operators (&&, ||, !)",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Robots constantly do math and compare numbers. Basic math uses <code class="font-mono">+</code>, <code class="font-mono">-</code>, <code class="font-mono">*</code> (multiply), <code class="font-mono">/</code> (divide), and <code class="font-mono">%</code> (remainder). Watch out for <strong>integer division</strong>: in C++, <code class="font-mono">5 / 2</code> equals <code class="font-mono">2</code> (not <code class="font-mono">2.5</code>) unless you use a decimal like <code class="font-mono">5.0 / 2.0</code>!</p>
                    <p>When combining two sensor conditions, use <strong>Logical Operators</strong>:</p>
                    <ul class="list-disc pl-5 space-y-1 text-sm text-stone-700">
                      <li><strong><code class="font-mono">&amp;&amp;</code> (AND):</strong> True only if <em>both</em> sides are true (e.g., <code class="font-mono">leftBlack &amp;&amp; rightBlack</code> -> intersection!).</li>
                      <li><strong><code class="font-mono">||</code> (OR):</strong> True if <em>either</em> side is true (e.g., <code class="font-mono">frontDist &lt; 15 || bumperHit</code> -> stop!).</li>
                      <li><strong><code class="font-mono">!</code> (NOT):</strong> Flips true to false, or false to true (e.g., <code class="font-mono">!isPressed</code>).</li>
                    </ul>
                  </div>
                `,
            codeSnippet: `int leftSensor = 1;   // 1 = black line
int rightSensor = 0;  // 0 = white floor
int distCm = 20;

if (leftSensor == 1 && rightSensor == 0) {
  Serial.println("Turn Left!");
}
if (distCm < 10 || distCm > 200) {
  Serial.println("Out of safe range!");
}`
          },
          {
            id: "cpp-2-2",
            code: "2.2",
            title: "Conditionals: if, else if, else & switch",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Use <strong><code class="font-mono">if / else if / else</code></strong> when your robot has more than two choices—for example, deciding between <em>Stop</em>, <em>Slow Down</em>, or <em>Full Speed</em> based on obstacle distance. C++ checks conditions from top to bottom and runs only the <strong>first</strong> branch that matches.</p>
                    <p>When checking one exact variable against fixed options (like Bluetooth remote commands <code class="font-mono">'F'</code>, <code class="font-mono">'B'</code>, <code class="font-mono">'L'</code>, <code class="font-mono">'R'</code>), a <strong><code class="font-mono">switch</code></strong> statement is cleaner than chaining five <code class="font-mono">else if</code> blocks. Don't forget <code class="font-mono">break;</code> at the end of each <code class="font-mono">case</code>!</p>
                  </div>
                `,
            codeSnippet: `int dist = 25;
if (dist < 10) {
  Serial.println("STOP!");
} else if (dist < 30) {
  Serial.println("Slow down");
} else {
  Serial.println("Full speed ahead");
}

char cmd = 'F';
switch (cmd) {
  case 'F': Serial.println("Forward"); break;
  case 'B': Serial.println("Backward"); break;
  default:  Serial.println("Stop"); break;
}`
          },
          {
            id: "cpp-2-3",
            code: "2.3",
            title: "Quick Check: Variables & Logic Mini-Quiz",
            summary: "Test your Module 2 skills before moving on to loops, arrays, and functions:",
            quiz: [
              {
                "q": "1. In C++, what is the result of int x = 5 / 2; ?",
                "options": [
                  "2.5",
                  "2",
                  "3"
                ],
                "answerIndex": 1,
                "feedback": "Correct! Dividing two integers drops the decimal remainder, giving 2. Use float with 5.0 / 2.0 for 2.5."
              },
              {
                "q": "2. Which operator means \"BOTH condition A AND condition B must be true\"?",
                "options": [
                  "||",
                  "&&",
                  "=="
                ],
                "answerIndex": 1,
                "feedback": "Correct! && is logical AND; || is logical OR."
              },
              {
                "q": "3. Why do we write const int ledPin = 13; instead of just int ledPin = 13;?",
                "options": [
                  "It makes the LED twice as bright",
                  "It prevents your code from accidentally changing the pin number",
                  "It is required for loops"
                ],
                "answerIndex": 1,
                "feedback": "Correct! const locks the value as read-only so it cannot be overwritten by mistake."
              }
            ]
          }
        ]
      },
      {
        id: "cpp-m3",
        title: "Module 3: Loops, Arrays & Functions",
        lessons: [
          {
            id: "cpp-3-0",
            code: "3.0",
            title: "Loops: for, while & How Iteration Works",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Instead of copying and pasting the same 4 lines ten times, programmers use <strong>loops</strong> to repeat actions automatically.</p>
                    <p>A <strong><code class="font-mono">for</code> loop</strong> is used when you know <em>how many times</em> to repeat (for example, blinking an LED 5 times or reading 5 IR sensors). It has three parts inside parentheses: <code class="font-mono">for (start; condition; step)</code>:</p>
                    <ul class="list-disc pl-5 space-y-1 text-sm text-stone-700">
                      <li><strong><code class="font-mono">int i = 0;</code></strong> — Start counting at 0.</li>
                      <li><strong><code class="font-mono">i &lt; 5;</code></strong> — Keep looping as long as <code class="font-mono">i</code> is less than 5 (runs for 0, 1, 2, 3, 4).</li>
                      <li><strong><code class="font-mono">i++</code></strong> — Add 1 to <code class="font-mono">i</code> after each round.</li>
                    </ul>
                    <p>A <strong><code class="font-mono">while</code> loop</strong> repeats as long as a condition stays true—ideal for waiting until a start button is pressed (<code class="font-mono">while (digitalRead(btnPin) == HIGH) { }</code>).</p>
                  </div>
                `,
            codeSnippet: `// Blink 5 times using a for loop
for (int i = 0; i < 5; i++) {
  digitalWrite(13, HIGH);
  delay(200);
  digitalWrite(13, LOW);
  delay(200);
}

// Wait until a button (connected to GND) is pressed
while (digitalRead(2) == HIGH) {
  // Do nothing, just wait...
}`
          },
          {
            id: "cpp-3-1",
            code: "3.1",
            title: "Arrays: Managing Multiple Sensors & LEDs",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Imagine building a Line Follower with 5 IR sensors. Creating <code class="font-mono">sensor1</code>, <code class="font-mono">sensor2</code>, <code class="font-mono">sensor3</code>, <code class="font-mono">sensor4</code>, <code class="font-mono">sensor5</code> gets messy fast. An <strong>array</strong> stores a whole list of values under one name, indexed starting at <strong>0</strong>!</p>
                    <p>Pairing an <strong>array</strong> with a <strong><code class="font-mono">for</code> loop</strong> lets you set up or read all 5 sensors in just 3 lines of code.</p>
                  </div>
                `,
            codeSnippet: `// 5 IR sensor pins stored in one array (indexes 0 to 4)
int sensorPins[5] = {A0, A1, A2, A3, A4};

void setup() {
  Serial.begin(9600);
  for (int i = 0; i < 5; i++) {
    pinMode(sensorPins[i], INPUT);
  }
}

void loop() {
  // Print all 5 sensor readings
  for (int i = 0; i < 5; i++) {
    Serial.print(analogRead(sensorPins[i]));
    Serial.print(" ");
  }
  Serial.println();
}`
          },
          {
            id: "cpp-3-2",
            code: "3.2",
            title: "Functions: Parameters & Return Values",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>A <strong>function</strong> packages a reusable task under a clear name so your <code class="font-mono">loop()</code> reads like plain English. Functions come in two flavors:</p>
                    <ul class="list-disc pl-5 space-y-1 text-sm text-stone-700">
                      <li><strong><code class="font-mono">void</code> functions:</strong> Perform an action (like <code class="font-mono">driveForward(int speed)</code>) and return nothing.</li>
                      <li><strong>Value-returning functions:</strong> Calculate a result and send it back using <code class="font-mono">return</code> (like <code class="font-mono">int readDistanceCm()</code>).</li>
                    </ul>
                  </div>
                `,
            codeSnippet: `// Function that RETURNS an integer distance
int readDistanceCm(int trig, int echo) {
  digitalWrite(trig, LOW); delayMicroseconds(2);
  digitalWrite(trig, HIGH); delayMicroseconds(10);
  digitalWrite(trig, LOW);
  long duration = pulseIn(echo, HIGH);
  return duration * 0.034 / 2;
}

void loop() {
  int dist = readDistanceCm(9, 10); // Clean 1-line call!
  Serial.println(dist);
  delay(200);
}`
          }
        ]
      },
      {
        id: "cpp-m4",
        title: "Module 4: Hardware I/O & Prototype Challenge",
        lessons: [
          {
            id: "cpp-4-0",
            code: "4.0",
            title: "Digital, Analog & Pushbutton Input (INPUT_PULLUP)",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Arduino pins communicate in three primary ways:</p>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Digital Output</h4>
                        <p class="text-stone-600"><code class="font-mono">digitalWrite(13, HIGH/LOW)</code> sends full 5V (ON) or 0V (OFF) to LEDs and buzzers.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">PWM Output (~)</h4>
                        <p class="text-stone-600"><code class="font-mono">analogWrite(pin, 0..255)</code> varies motor speed or LED brightness on <code class="font-mono">~</code> pins.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Button Input</h4>
                        <p class="text-stone-600"><code class="font-mono">pinMode(2, INPUT_PULLUP)</code> uses Arduino's built-in resistor! Button reads <code class="font-mono">LOW</code> when pressed.</p>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-4-1",
            code: "4.1",
            title: "Wiring HC-SR04 Ultrasonic & 16x2 I2C LCD",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Let's wire two essential robotics parts to your Arduino Uno: the <strong>HC-SR04 Ultrasonic Sensor</strong> (measures distance using sound waves; <code class="font-mono">0.034 / 2</code> converts microseconds of travel time into one-way centimeters) and a <strong>16x2 I2C LCD</strong> (displays live text using only 4 wires).</p>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div class="overflow-x-auto rounded-2xl border border-stone-200">
                        <table class="w-full text-left text-xs">
                          <thead class="bg-ink text-gold">
                            <tr><th class="px-3 py-2">HC-SR04 Pin</th><th class="px-3 py-2">Arduino Uno</th></tr>
                          </thead>
                          <tbody class="divide-y divide-stone-200 bg-white">
                            <tr><td class="px-3 py-2 font-bold">VCC</td><td class="px-3 py-2 font-mono">5V</td></tr>
                            <tr><td class="px-3 py-2 font-bold">TRIG</td><td class="px-3 py-2 font-mono">Pin 9</td></tr>
                            <tr><td class="px-3 py-2 font-bold">ECHO</td><td class="px-3 py-2 font-mono">Pin 10</td></tr>
                            <tr><td class="px-3 py-2 font-bold">GND</td><td class="px-3 py-2 font-mono">GND</td></tr>
                          </tbody>
                        </table>
                      </div>

                      <div class="overflow-x-auto rounded-2xl border border-stone-200">
                        <table class="w-full text-left text-xs">
                          <thead class="bg-gold text-ink">
                            <tr><th class="px-3 py-2">I2C LCD Pin</th><th class="px-3 py-2">Arduino Uno</th></tr>
                          </thead>
                          <tbody class="divide-y divide-stone-200 bg-white">
                            <tr><td class="px-3 py-2 font-bold">GND</td><td class="px-3 py-2 font-mono">GND</td></tr>
                            <tr><td class="px-3 py-2 font-bold">VCC</td><td class="px-3 py-2 font-mono">5V</td></tr>
                            <tr><td class="px-3 py-2 font-bold">SDA</td><td class="px-3 py-2 font-mono">A4</td></tr>
                            <tr><td class="px-3 py-2 font-bold">SCL</td><td class="px-3 py-2 font-mono">A5</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-4-2",
            code: "4.2",
            title: "Activity: Smart Proximity Alert Prototype",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Put everything from Modules 1–4 together! Using your Arduino kit (or <a href="https://wokwi.com/projects/new/arduino-uno" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">Wokwi Simulator</a>), build a <strong>Smart Proximity Alert</strong>:</p>
                    <ol class="list-decimal pl-5 space-y-1.5 text-sm text-stone-700">
                      <li>Wire the HC-SR04 sensor, I2C LCD, and an LED (+ 220Ω resistor on Pin 13).</li>
                      <li>Create a reusable function <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">int readDistanceCm()</code> that triggers the sensor and returns the distance in cm.</li>
                      <li>Print <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Dist: XX cm</code> on row 1 of the LCD.</li>
                      <li>If distance is less than <strong>15 cm</strong>, turn the LED <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">HIGH</code> and print <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">ALERT!</code> on row 2; otherwise keep the LED <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">LOW</code> and print <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Clear</code>.</li>
                    </ol>

                    <details class="rounded-2xl bg-cream border border-stone-200 p-4">
                      <summary class="cursor-pointer font-bold text-xs sm:text-sm text-ink">Stuck? Click here to reveal a Reference Solution</summary>
                      <div class="mt-3 rounded-xl bg-ink text-stone-100 p-4 overflow-x-auto text-xs font-mono leading-relaxed">
<pre><code>#include &lt;Wire.h&gt;
#include &lt;LiquidCrystal_I2C.h&gt;

LiquidCrystal_I2C lcd(0x27, 16, 2);
const int trigPin = 9;
const int echoPin = 10;
const int ledPin = 13;

int readDistanceCm() {
  digitalWrite(trigPin, LOW); delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  return duration * 0.034 / 2;
}

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(ledPin, OUTPUT);
  lcd.init();
  lcd.backlight();
}

void loop() {
  int distance = readDistanceCm();
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Dist: "); lcd.print(distance); lcd.print(" cm");

  if (distance &gt; 0 &amp;&amp; distance &lt; 15) {
    digitalWrite(ledPin, HIGH);
    lcd.setCursor(0, 1); lcd.print("ALERT: Too Close!");
  } else {
    digitalWrite(ledPin, LOW);
    lcd.setCursor(0, 1); lcd.print("Status: Clear");
  }
  delay(250);
}</code></pre>
                      </div>
                    </details>
                  </div>
                `
          },
          {
            id: "cpp-4-3",
            code: "4.3",
            title: "Further Readings & Video Tutorials",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Keep leveling up your C++ skills with these curated courses, video playlists, and official references:</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <a href="https://www.netacad.com/launch?id=6259a36a-b5e4-4d8f-81b0-a1d1ed4ee8c7&tab=curriculum&view=52d33cbe-33d7-5b45-af0c-a00f5500cf03" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">Cisco NetAcad: C++ Essentials 1 ↗</p>
                        <p class="text-xs text-stone-600">Structured C++ fundamentals and certification prep.</p>
                      </a>
                      <a href="https://www.youtube.com/playlist?list=PL43pGnjiVwgQHLPnuH9ch-LhZdwckM8Tq" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">CodeBeauty: C++ for Beginners Playlist ↗</p>
                        <p class="text-xs text-stone-600">Beginner-friendly video walkthroughs on variables, loops, and functions.</p>
                      </a>
                      <a href="https://www.learncpp.com/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">LearnCpp.com ↗</p>
                        <p class="text-xs text-stone-600">Step-by-step written guide for modern C++ concepts.</p>
                      </a>
                      <a href="https://docs.arduino.cc/language-reference/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">Arduino Language Reference ↗</p>
                        <p class="text-xs text-stone-600">Official lookup for pinMode, digitalWrite, analogWrite, and pulseIn.</p>
                      </a>
                    </div>
                  </div>
                `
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
    creator: "John Paul Magdaraog",
    symbol: "Py",
    description: "Master Python basics—variables, lists, functions, and loops—for Raspberry Pi robotics and computer vision.",
    resources: [
      {"label":"Python 3 & VS Code Setup","type":"Software"},
      {"label":"Python Robotics Cheat Sheet","type":"Reference"}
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
            codeSnippet: `robot_name = "MRSP-Bot"
speed = 65
is_running = True

print(f"{robot_name} speed: {speed}%")`
          },
          {
            id: "py-1-1",
            code: "1.1",
            title: "Conditionals, Loops & Functions",
            summary: "Write reusable functions for motor movement and use while loops to keep checking sensors.",
            tip: "Always include a small sleep delay inside infinite loops so the CPU stays cool.",
            codeSnippet: `def check_distance(cm):
    if cm < 15:
        return "STOP"
    return "GO"

for d in [30, 12, 20]:
    print(d, "cm ->", check_distance(d))`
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
    creator: "John Paul Magdaraog",
    symbol: "SP",
    description: "Build and program LEGO SPIKE Prime robots using Scratch Word Blocks, motor ports, and color sensors.",
    resources: [
      {"label":"LEGO Education SPIKE App","type":"Software"},
      {"label":"Line Follower Calibration Guide","type":"Guide"}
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
            codeSnippet: `# Word Blocks Logic:
when program starts
set movement motors to A + B
forever:
  if (reflection < 50%):
    turn left (steer -30)
  else:
    turn right (steer +30)`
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
    creator: "John Paul Magdaraog",
    symbol: "CAD",
    description: "Design robot chassis plates, motor brackets, and competition frames with exact millimeter dimensions.",
    resources: [
      {"label":"Autodesk Student Education Access","type":"License"},
      {"label":"Standard M3 Screw & Motor Hole Sizes","type":"Reference"}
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
    creator: "John Paul Magdaraog",
    symbol: "AI",
    description: "Set up the Felta / Nashenbot AISTEAM 101S (micro:bit edition), map AI Camera ports, and program AIcode blocks.",
    resources: [
      {"label":"AIcode Desktop Software Guide","type":"Software"},
      {"label":"AISTEAM 101S Port & USB Map","type":"Reference"}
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
        visualHtml: lesson.visualHtml,
        quiz: lesson.quiz,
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
  document.getElementById("roadmap-course-creator").textContent = course.creator ? "By: " + course.creator : "";
  document.getElementById("roadmap-resources").innerHTML = course.resources.map(function (resource) {
    var label = roadmapEscape(resource.label);
    var type = roadmapEscape(resource.type);
    if (resource.url) {
      return '<a class="roadmap-resource" href="' + roadmapEscape(resource.url) +
        '" target="_blank" rel="noopener noreferrer"><span>' + label +
        '</span><span class="roadmap-resource-type">' + type + " ↗</span></a>";
    }
    if (resource.jumpLessonId) {
      return '<button class="roadmap-resource" type="button" data-jump-lesson="' +
        roadmapEscape(resource.jumpLessonId) + '"><span>' + label +
        '</span><span class="roadmap-resource-type">Open ' + type + " →</span></button>";
    }
    return '<div class="roadmap-resource"><span>' + label +
      '</span><span class="roadmap-resource-type">' + type + "</span></div>";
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
          "Mark complete: " + roadmapEscape(lesson.title),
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
    activeCompleteButton.textContent = "Mark complete";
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
      var completed = roadmapProgress[lessonId] === true;
      button.classList.toggle("is-complete", completed);
      button.setAttribute("aria-pressed", String(completed));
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
  completeButton.textContent = "Mark complete";
  completeButton.setAttribute("aria-pressed", String(roadmapProgress[lesson.id] === true));
  previousButton.disabled = activeIndex <= 0;
  nextButton.disabled = false;
  nextButton.textContent = activeIndex >= lessons.length - 1 ? "Complete course ✓" : "Next lesson →";

  var lessonContent = lesson.summary ? "<p>" + roadmapEscape(lesson.summary) + "</p>" : "";
  if (lesson.visualHtml) lessonContent += lesson.visualHtml;
  if (lesson.quiz && lesson.quiz.length) {
    lessonContent += '<div class="roadmap-quiz">' + lesson.quiz.map(function (item, questionIndex) {
      return '<div class="roadmap-quiz-item"><p class="roadmap-quiz-question">' + roadmapEscape(item.q) +
        '</p><div class="roadmap-quiz-options">' + item.options.map(function (option, optionIndex) {
          return '<button class="roadmap-quiz-option" type="button" data-quiz-question="' + questionIndex +
            '" data-quiz-option="' + optionIndex + '">' + roadmapEscape(option) + "</button>";
        }).join("") + '</div><p class="roadmap-quiz-feedback" data-quiz-feedback="' + questionIndex +
        '" role="status" hidden></p></div>';
    }).join("") + "</div>";
  }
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
  if (!nextLesson) {
    if (offset > 0) openRoadmapComplete(course);
    return;
  }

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

function openRoadmapLessonById(lessonId) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;
  var target = roadmapLessons(course).find(function (lesson) { return lesson.id === lessonId; });
  if (!target) return;
  roadmapExpandedModules[target.moduleId] = true;
  setRoadmapTab("outline");
  renderRoadmapOutline(course);
  selectRoadmapLesson(lessonId, true, true);
}

function handleRoadmapQuizClick(button) {
  var course = ROADMAP_COURSES.find(function (item) { return item.id === roadmapActiveCourseId; });
  if (!course) return;
  var lesson = roadmapLessons(course).find(function (item) { return item.id === roadmapActiveLessonId; });
  if (!lesson || !lesson.quiz) return;
  var questionIndex = Number(button.getAttribute("data-quiz-question"));
  var optionIndex = Number(button.getAttribute("data-quiz-option"));
  var question = lesson.quiz[questionIndex];
  if (!question) return;
  var item = button.closest(".roadmap-quiz-item");
  var feedback = item.querySelector(".roadmap-quiz-feedback");
  item.querySelectorAll(".roadmap-quiz-option").forEach(function (option) {
    option.classList.remove("is-correct", "is-wrong");
  });
  var correct = optionIndex === question.answerIndex;
  button.classList.add(correct ? "is-correct" : "is-wrong");
  feedback.hidden = false;
  feedback.classList.toggle("is-correct", correct);
  feedback.classList.toggle("is-wrong", !correct);
  feedback.textContent = correct ? question.feedback : "Not quite—try another option!";
}

var ROADMAP_SURVEY_KEY = "mrsp_course_surveys";
var roadmapSurveyRating = 0;
var roadmapModalReturnFocus = null;

function showRoadmapModalStep(step) {
  ["summary", "survey", "done"].forEach(function (name) {
    document.getElementById("roadmap-complete-" + name).hidden = name !== step;
  });
  var focusTarget = document.querySelector("#roadmap-complete-" + step + " button, #roadmap-complete-" + step + " textarea");
  if (focusTarget) focusTarget.focus();
}

function resetRoadmapSurvey() {
  roadmapSurveyRating = 0;
  document.getElementById("roadmap-survey-comment").value = "";
  document.getElementById("roadmap-survey-error").hidden = true;
  document.querySelectorAll("[data-survey-rate]").forEach(function (button) {
    button.setAttribute("aria-pressed", "false");
  });
}

function openRoadmapComplete(course) {
  roadmapLessons(course).forEach(function (lesson) { roadmapProgress[lesson.id] = true; });
  saveRoadmapProgress();
  renderRoadmapCourseProgress(course);
  renderRoadmapCatalog();
  document.getElementById("roadmap-complete-course").textContent = course.title;
  resetRoadmapSurvey();
  roadmapModalReturnFocus = document.activeElement;
  var modal = document.getElementById("roadmap-complete-modal");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  showRoadmapModalStep("summary");
}

function closeRoadmapComplete(backToCatalog) {
  document.getElementById("roadmap-complete-modal").hidden = true;
  document.body.style.overflow = "";
  resetRoadmapSurvey();
  if (backToCatalog) closeRoadmapCourse();
  else if (roadmapModalReturnFocus && roadmapModalReturnFocus.focus) roadmapModalReturnFocus.focus();
}

function initializeRoadmapComplete() {
  var modal = document.getElementById("roadmap-complete-modal");
  document.getElementById("roadmap-complete-close").addEventListener("click", function () { closeRoadmapComplete(false); });
  modal.addEventListener("click", function (event) { if (event.target === modal) closeRoadmapComplete(false); });
  document.getElementById("roadmap-complete-survey-open").addEventListener("click", function () { showRoadmapModalStep("survey"); });
  document.getElementById("roadmap-complete-back").addEventListener("click", function () { closeRoadmapComplete(true); });
  document.getElementById("roadmap-survey-cancel").addEventListener("click", function () { showRoadmapModalStep("summary"); });
  document.getElementById("roadmap-survey-done-back").addEventListener("click", function () { closeRoadmapComplete(true); });
  document.querySelectorAll("[data-survey-rate]").forEach(function (button) {
    button.addEventListener("click", function () {
      roadmapSurveyRating = Number(button.getAttribute("data-survey-rate"));
      document.getElementById("roadmap-survey-error").hidden = true;
      document.querySelectorAll("[data-survey-rate]").forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
    });
  });
  document.getElementById("roadmap-survey-submit").addEventListener("click", function () {
    if (!roadmapSurveyRating) {
      document.getElementById("roadmap-survey-error").hidden = false;
      return;
    }
    try {
      var surveys = JSON.parse(window.localStorage.getItem(ROADMAP_SURVEY_KEY) || "[]");
      surveys.push({
        courseId: roadmapActiveCourseId,
        rating: roadmapSurveyRating,
        comment: document.getElementById("roadmap-survey-comment").value.trim(),
        date: new Date().toISOString()
      });
      window.localStorage.setItem(ROADMAP_SURVEY_KEY, JSON.stringify(surveys));
    } catch (error) {}
    showRoadmapModalStep("done");
  });
  document.addEventListener("keydown", function (event) {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      closeRoadmapComplete(false);
    } else if (event.key === "Tab") {
      var focusable = Array.prototype.filter.call(
        modal.querySelectorAll("button, textarea, a[href]"),
        function (element) { return element.offsetParent !== null; }
      );
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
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
  document.getElementById("roadmap-resources").addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) return;
    var jump = event.target.closest("[data-jump-lesson]");
    if (jump) openRoadmapLessonById(jump.getAttribute("data-jump-lesson"));
  });
  document.getElementById("roadmap-lesson-content").addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) return;
    var option = event.target.closest(".roadmap-quiz-option");
    if (option) handleRoadmapQuizClick(option);
  });
  initializeRoadmapComplete();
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