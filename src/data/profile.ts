// All site content lives here. Edit this file to update the portfolio; no component changes needed.
// Empty strings hide the matching button or link.

export const profile = {
  name: "Anuj Kumar",
  title: "Mobile App Developer",
  tagline: "Android, Flutter and app security",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  now: { role: "Mobile App Developer", org: "UIDAI – Aadhaar" },
  summary:
    "Production Android apps and SDKs used by millions of people across national-scale identity and telecom platforms. Built to run smoothly on low-end phones and to hold up on rooted ones.",
  about: [
    "I've worked on software that India uses every day: the Aadhaar app and its FaceAuth SDK at UIDAI, and JioPhone OS features and cross-platform Flutter apps at Jio Platforms.",
    "I build mobile apps, the APIs behind them and the web tools around them. My code follows clean architecture and SOLID principles: clear layers, small focused components, and tests that make change safe.",
    "Performance, reliability and security are built in from the start. I'm open to new roles and freelance projects.",
  ],
  email: "anuj.nitp19@gmail.com",
  phone: "+91 95465 32484",
  linkedin: "https://www.linkedin.com/in/anuj-kumar-b80825190",
  github: "", // add your GitHub profile URL to show the button
  resume: "/Anuj-Kumar-Resume.pdf",
  bookCall: "", // e.g. a Cal.com link for freelance calls
  siteUrl: "https://anuj.is-a.dev", // change once the domain is live
};

export const stats = [
  { value: "3+", label: "years shipping mobile apps" },
  { value: "75%+", label: "fewer crashes at Jio and Aadhaar" },
  { value: "100%", label: "high-severity vulnerabilities resolved" },
  { value: "350+", label: "LeetCode problems solved" },
];

export type Service = { title: string; blurb: string; detail: string; tags: string[] };
export const services: Service[] = [
  {
    title: "Native Android apps",
    blurb: "Kotlin and Jetpack Compose apps with clean architecture, built to stay smooth on low-spec hardware.",
    detail: "MVVM / Clean Architecture, Coroutines and Flow, Room, background work, lifecycle and memory profiling, Play Store releases.",
    tags: ["Kotlin", "Compose", "MVVM"],
  },
  {
    title: "Flutter cross-platform",
    blurb: "One codebase for Android and iOS with a consistent feel and real-time cloud sync.",
    detail: "Riverpod, BLoC or Redux state, Dio networking, Firebase Auth, Firestore, FCM and Crashlytics, Hive for offline data.",
    tags: ["Flutter", "Dart", "Firebase"],
  },
  {
    title: "App security hardening",
    blurb: "Make your APK hard to reverse-engineer, hook or tamper with, and pass security audits.",
    detail: "NDK/JNI native layers, Keystore TEE keys, AES-256-GCM and HMAC, ECDSA and Ed25519 signing, RASP, root and Frida/Xposed detection, R8 obfuscation, Fortify and Black Duck remediation.",
    tags: ["NDK / C++", "Keystore TEE", "RASP"],
  },
  {
    title: "Web apps and backend APIs",
    blurb: "Full-stack side of the house: Next.js front ends and Go services behind them.",
    detail: "Next.js and React, REST and GraphQL APIs, Go with Gin, PostgreSQL, Docker, background workers, hexagonal architecture.",
    tags: ["Next.js", "Go", "Postgres"],
  },
];

export type Project = {
  id: string;
  name: string;
  org: string;
  kind: "professional" | "side";
  platform: string;
  problem: string;
  built: string[];
  impact?: string;
  stack: string[];
  repo?: string;
  demo?: string;
  playStore?: string;
  icon: "face" | "guide" | "shield" | "qr" | "mail";
};

export const projects: Project[] = [
  {
    id: "aadhaar-hardening",
    name: "Aadhaar app",
    org: "UIDAI",
    kind: "professional",
    platform: "Android · Play Store",
    problem: "UIDAI's official app for sharing and verifying Aadhaar, authenticating, managing updates, viewing history and locking biometrics, all in seconds.",
    built: [
      "Developed and improved features across the app's core flows, including authentication, in Kotlin and Jetpack Compose with a clean MVVM architecture.",
      "Hardened the app against reverse engineering: moved root, emulator and debugger checks into native C++ and added runtime (RASP) detection of Frida and Xposed.",
      "Protected code and data with string encryption, control-flow flattening and R8 obfuscation, and fixed findings from security audits.",
    ],
    stack: ["Kotlin", "Compose", "MVVM", "NDK / C++", "RASP", "R8"],
    icon: "shield",
    playStore: "https://play.google.com/store/apps/details?id=in.gov.uidai.pehchaan",
  },
  {
    id: "faceauth",
    name: "Aadhaar FaceAuth SDK",
    org: "UIDAI",
    kind: "professional",
    platform: "Android SDK · Kotlin + C++",
    problem: "A secure Android SDK for Aadhaar face authentication, simple for citizens to use and built to resist spoofing and tampering.",
    built: [
      "Built the SDK from scratch in Kotlin and C++, with a simple API that partner apps can integrate quickly.",
      "Delivered face-match and enrolment flows with liveness detection, so a photo or video can't pass as a real person.",
      "Implemented secure device registration, with keys generated and kept in the phone's secure hardware (Keystore TEE) and protection against replayed requests.",
      "Encrypted and signed all authentication data using industry-standard cryptography, and kept sensitive keys and logic in native C++ out of reach of decompilers.",
    ],
    stack: ["Kotlin", "C++ / JNI", "Keystore TEE", "AES-GCM", "ECDSA", "Liveness"],
    icon: "face",
  },
  {
    id: "jiophoneguide",
    name: "JioPhoneGuide",
    org: "Jio Platforms",
    kind: "professional",
    platform: "Android · JioPhone Prima",
    problem: "An interactive guide that helps first-time smartphone users explore the JioPhone Prima through a 360° view and hands-on app practice.",
    built: [
      "Built an interactive onboarding app with tutorials and guided simulations of the phone's interface and popular apps.",
      "Tuned performance for low-spec JioPhone hardware.",
      "Worked with DevOps on Black Duck and Fortify reports and resolved every high-severity finding before release.",
    ],
    stack: ["Kotlin", "Java", "Android SDK", "AOSP"],
    icon: "guide",
    playStore: "https://play.google.com/store/apps/details?id=com.jio.jiophoneguide",
  },
  {
    id: "jiothings",
    name: "JioThings",
    org: "Jio Platforms",
    kind: "professional",
    platform: "Flutter · Android + iOS",
    problem: "One app to set up and control Jio's smart devices: Bluetooth trackers, GPS finders, smart-car devices and dashcams.",
    built: [
      "Built core flows in Flutter for Android and iOS: sign-in, secure device pairing, user profiles and support for multiple devices.",
      "Built a real-time, cloud-synced dashboard showing each device's battery, online status and activity history.",
      "Added safety and insight features, including quick SOS access and usage analytics.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Real-time sync"],
    icon: "guide",
    playStore: "https://play.google.com/store/apps/details?id=com.jio.consumer.jiothings",
  },
  {
    id: "qr-ordering",
    name: "QR table ordering",
    org: "Personal project",
    kind: "side",
    platform: "Web app · Next.js",
    problem: "Restaurants lose time and orders when guests wait for a waiter to take orders or bring the bill.",
    built: [
      "Guests scan the table's QR code to join, browse the menu, build a cart and place orders from their own phone.",
      "Live order status, bill request and a 'call waiter' button.",
    ],
    stack: ["Next.js", "React", "TypeScript", "REST"],
    repo: "",
    demo: "",
    icon: "qr",
  },
];

export type Job = { org: string; role: string; place: string; from: string; to: string; points: string[]; tags: string[] };
export const experience: Job[] = [
  {
    org: "UIDAI – Aadhaar",
    role: "Mobile App Developer",
    place: "Bengaluru",
    from: "Feb 2026",
    to: "Present",
    points: [
      "Built the Aadhaar FaceAuth SDK from scratch in Kotlin and C++, with liveness detection and keys protected in secure hardware.",
      "Developed features for the Aadhaar app and hardened it against reverse engineering and tampering with native checks, runtime protection and obfuscation.",
      "Improved app stability through crash analysis and profiling, contributing to a 75%+ drop in crashes.",
    ],
    tags: ["Kotlin", "C++ / JNI", "Compose", "Security"],
  },
  {
    org: "Jio Platforms Ltd.",
    role: "Software Development Engineer",
    place: "Bengaluru",
    from: "Jun 2023",
    to: "2025",
    points: [
      "Delivered production features for JioPhone OS apps with Kotlin, Java, Coroutines and Compose.",
      "Cut crashes and bugs by 75%+ through root-cause analysis and lifecycle and memory profiling.",
      "Built Flutter apps for Android and iOS, and customised AOSP Wi-Fi and BLE components.",
    ],
    tags: ["Kotlin", "Flutter", "AOSP", "BLE"],
  },
  {
    org: "NIT Patna",
    role: "B.Tech, Electronics & Communication",
    place: "Patna",
    from: "2019",
    to: "2023",
    points: [
      "CGPA 7.56.",
      "Captain of the volleyball team.",
      "Volunteer with the National Service Scheme (NSS).",
    ],
    tags: [],
  },
  {
    org: "Jawahar Navodaya Vidyalaya, Barun",
    role: "High school",
    place: "Aurangabad, Bihar",
    from: "2011",
    to: "2018",
    points: [],
    tags: [],
  },
];

export const process = [
  { title: "Understand", text: "Users, devices and threat model first. Who uses it, on what hardware, and who might attack it." },
  { title: "Design", text: "Clean architecture boundaries so UI, data and security can change independently." },
  { title: "Build", text: "Small, reviewed increments in Kotlin, Flutter or Go, with sensitive logic kept native." },
  { title: "Break it", text: "Decompile, hook and profile my own build before anyone else does." },
  { title: "Ship and watch", text: "Staged Play Store releases, Crashlytics and quick follow-up fixes." },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Kotlin", "Java", "Dart", "C++ (NDK/JNI)", "TypeScript", "Go"] },
  { group: "Android", items: ["Android SDK", "Jetpack Compose", "Material Design", "MVVM", "Clean Architecture", "Coroutines", "Flow", "Room", "AOSP"] },
  { group: "Cross-platform", items: ["Flutter", "Riverpod", "BLoC", "Redux", "Hive", "BLE", "Wi-Fi"] },
  { group: "Security", items: ["AES-256-GCM", "HMAC", "ECDSA / Ed25519", "Keystore TEE", "RASP", "R8 obfuscation", "Frida/Xposed hardening"] },
  { group: "Networking & cloud", items: ["Retrofit", "Dio", "REST", "GraphQL", "WebSockets", "Firebase", "AWS", "GCP"] },
  { group: "Web & backend", items: ["Next.js", "React", "Gin", "PostgreSQL", "Docker"] },
  { group: "Tools", items: ["Android Studio", "Xcode", "Git", "Gradle", "Postman", "Figma", "Fortify", "Black Duck"] },
];

export const marquee = ["Kotlin", "Jetpack Compose", "Flutter", "C++ / JNI", "Keystore TEE", "RASP", "Firebase", "AOSP", "BLE", "Next.js", "Go", "PostgreSQL", "Docker"];

// The terminal in the security section replays these attack / defence pairs.
export const securityStory = [
  { attack: "jadx -d out samplepay.apk", result: "strings encrypted · control flow flattened", ok: true },
  { attack: "frida -U -f com.example.samplepay -l hook_root.js", result: "RASP: instrumentation detected · session killed", ok: true },
  { attack: "resetprop ro.debuggable 0  # hide root", result: "native root check in .so · device flagged", ok: true },
  { attack: "replay captured payment request", result: "nonce mismatch · request rejected", ok: true },
  { attack: "extract signing key from APK", result: "key is non-extractable · lives in Keystore TEE", ok: true },
];
