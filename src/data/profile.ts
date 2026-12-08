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
    "Production Android apps and SDKs that millions of people rely on, from Aadhaar face authentication to JioPhone OS features. Built to run smoothly on low-end phones and to hold up on rooted ones.",
  about: [
    "For 3+ years I've shipped mobile software at national scale: first at Jio Platforms, building JioPhone OS features and cross-platform Flutter apps, and now at UIDAI, where I work on the Aadhaar app and its FaceAuth SDK.",
    "My niche is where mobile meets security. I move sensitive logic into native C++, keep keys inside the hardware Keystore, and assume someone will open the APK in JADX and attach Frida on day one.",
    "Outside work I build full-stack side projects in Next.js and Go, and I'm open to full-time roles and freelance work.",
  ],
  email: "anuj.nitp19@gmail.com",
  linkedin: "https://www.linkedin.com/in/anuj-kumar-b80825190",
  github: "", // add your GitHub profile URL to show the button
  resume: "/Anuj-Kumar-Resume.pdf",
  bookCall: "", // e.g. a Cal.com link for freelance calls
  siteUrl: "https://anuj.is-a.dev", // change once the domain is live
};

export const stats = [
  { value: "3+", label: "years shipping mobile apps" },
  { value: "55%", label: "fewer crashes at Jio" },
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
  icon: "face" | "guide" | "shield" | "qr" | "mail";
};

export const projects: Project[] = [
  {
    id: "faceauth",
    name: "Aadhaar FaceAuth SDK",
    org: "UIDAI",
    kind: "professional",
    platform: "Android SDK · Kotlin + C++",
    problem: "Face authentication for Aadhaar has to be both easy for citizens and very hard to fake or tamper with.",
    built: [
      "Architected the Android FaceAuth SDK from scratch with a 6-step cryptographic device-registration handshake: ECDSA keys generated in the hardware-backed Keystore TEE and nonce-based replay protection.",
      "Built the encrypted PID block pipeline with AES-256-GCM, HMAC integrity checks and payloads signed by non-extractable Ed25519 / secp384r1 keys.",
      "Delivered two flows (face match + PID, and enrolment-only PID) with liveness detection, and a JNI bridge that keeps AUA keys out of readable Java code.",
    ],
    impact: "All key derivation and signing live in native C++, closing the JADX and Frida attack paths found in audit.",
    stack: ["Kotlin", "C++ / JNI", "Keystore TEE", "AES-GCM", "ECDSA", "Liveness"],
    icon: "face",
  },
  {
    id: "aadhaar-hardening",
    name: "Aadhaar app hardening",
    org: "UIDAI",
    kind: "professional",
    platform: "Android · Play Store",
    problem: "A JADX audit showed the Java root and emulator checks could be bypassed in minutes.",
    built: [
      "Moved root, emulator and debugger detection into native .so binaries, closing Settings.Secure spoofing gaps.",
      "Added RASP for runtime Frida/Xposed detection, control-flow flattening, AES string encryption and R8 obfuscation.",
      "Improved authentication flows and redesigned UI in Jetpack Compose with Material Design, shipping Play Store releases.",
    ],
    impact: "Decompiled logic is practically unreadable, on an app used by millions of people.",
    stack: ["Kotlin", "Compose", "NDK", "RASP", "R8"],
    icon: "shield",
  },
  {
    id: "jio-parental",
    name: "Jio Parental Control",
    org: "Jio Platforms",
    kind: "professional",
    platform: "Flutter · Android + iOS",
    problem: "Parents need a simple way to see and shape their children's screen time across devices.",
    built: [
      "Built core flows: splash, sign-in, secure child-device pairing, profiles, SOS access and multi-child support.",
      "Built a real-time cloud-synced dashboard with battery, online status, content history and screen-time analytics.",
      "Added age-based content filtering and usage-pattern tracking.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Real-time sync"],
    icon: "guide",
  },
  {
    id: "jiophoneguide",
    name: "JioPhoneGuide",
    org: "Jio Platforms",
    kind: "professional",
    platform: "Android · JioPhone Prima",
    problem: "Many JioPhone Prima buyers are using a smartphone for the very first time.",
    built: [
      "Built an interactive onboarding app with tutorials and guided simulations of the phone's interface and popular apps.",
      "Tuned performance for low-spec JioPhone hardware.",
      "Worked with DevOps on Black Duck and Fortify reports and resolved every high-severity finding before release.",
    ],
    stack: ["Kotlin", "Java", "Android SDK", "AOSP"],
    icon: "guide",
  },
  {
    id: "qr-ordering",
    name: "QR table ordering",
    org: "Side project",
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
  {
    id: "otp-service",
    name: "Email OTP microservice",
    org: "Side project",
    kind: "side",
    platform: "Backend · Go",
    problem: "Many apps need email verification without coupling it to their main backend.",
    built: [
      "A standalone service that issues and verifies one-time codes, built with hexagonal (ports and adapters) architecture.",
      "Gin HTTP adapter, PostgreSQL storage and a background worker for email delivery, all in Docker.",
    ],
    stack: ["Go", "Gin", "PostgreSQL", "Docker", "Worker"],
    repo: "",
    icon: "mail",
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
      "Architected the Android FaceAuth SDK and its TEE-backed cryptographic handshake.",
      "Hardened the Aadhaar app with native security checks, RASP and obfuscation.",
      "Shipped Compose UI redesigns and Play Store releases to millions of users.",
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
      "Cut crashes and bugs by 55% through root-cause analysis and lifecycle and memory profiling.",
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
    points: ["CGPA 7.56. 350+ data-structures and algorithms problems solved on LeetCode."],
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
  { attack: "jadx -d out aadhaar.apk", result: "strings encrypted · control flow flattened", ok: true },
  { attack: "frida -U -f in.gov.uidai -l hook_root.js", result: "RASP: instrumentation detected · session killed", ok: true },
  { attack: "resetprop ro.debuggable 0  # hide root", result: "native root check in .so · device flagged", ok: true },
  { attack: "replay captured PID block", result: "nonce mismatch · request rejected", ok: true },
  { attack: "extract signing key from APK", result: "key is non-extractable · lives in Keystore TEE", ok: true },
];
