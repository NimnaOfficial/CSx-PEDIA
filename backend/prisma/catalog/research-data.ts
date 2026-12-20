export interface ResearchSeedItem {
  slug: string;
  title: string;
  type: string;
  categorySlug: string;
  heroImg: string;
  published: boolean;
  createdAt?: string;
  content: string; // Executive Abstract (Markdown)
  advancedData: {
    methodology: string;
    conclusion: string;
    metrics: { label: string; value: string; trend: string }[];
    figures: { title: string; url: string; hue: string }[];
    dataSources: { name: string; type: string; size: string; url: string }[];
    metadata: {
      writer: string;
      contributors: string[];
      startDate: string;
      endDate: string;
      topics: string[];
      explorerRating: string;
      explorerViews: string;
    };
    routing: {
      targetRecent: boolean;
      targetUpcoming: boolean;
      targetPrototypes: boolean;
      targetExplorer: boolean;
    };
  };
}

export const CATEGORIES_DATA = [
  { slug: 'security-logs', name: 'Security Logs' },
  { slug: 'data-engineering', name: 'Data Engineering & Pipelines' },
  { slug: 'ai-research', name: 'AI Research' },
  { slug: 'documentation', name: 'Documentation & Standards' },
  { slug: 'mathematical-modeling', name: 'Mathematical Modeling' },
  { slug: 'systems-compilers', name: 'Systems & Compiler Architecture' },
  { slug: 'linux-display-engineering', name: 'Linux & Wayland Display Engineering' },
  { slug: 'iot-cyber-physical', name: 'IoT & Cyber-Physical SCADA' },
];

const IMG = {
  iot: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
  stats: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
  security: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
  linux: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1200&auto=format&fit=crop',
  color: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
  gpu: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=1200&auto=format&fit=crop',
  compiler: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
  network: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
  crypto: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop',
  ai: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
  audio: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop',
};

export const NEW_RESEARCH_POSTS: ResearchSeedItem[] = [
  // =========================================================================
  // 1. AQUAINTEL IoT v13.0 — 70-PAGE FINAL PROJECT REPORT (docs/)
  // =========================================================================
  {
    slug: 'aquaintel-iot-v13-dual-core-scada-report',
    title: 'AquaIntel IoT v13.0: Dual-Core Headless Smart Water Tank SCADA & Automated Control System',
    type: 'Documentation',
    categorySlug: 'iot-cyber-physical',
    heroImg: 'from-sky-900 via-blue-950 to-black',
    published: true,
    createdAt: '2026-12-16T10:00:00Z',
    content: `## Executive Summary

Overhead water storage tanks represent critical residential, commercial, and agricultural infrastructure across Sri Lanka's Wet, Intermediate, and Dry Zones. Conventional float-ball valves and unmonitored manual wall switches suffer from mechanical calcification jamming, severe rooftop overflows, catastrophic dry-run pump burnouts, zero quantitative depth visibility, and complete smart-home collapse during ISP outages.

**AquaIntel IoT v13.0** (70-page NIBM HNDSE26.1F IoT Engineering Capstone) resolves these failure modes through an industrial-grade, four-layer cyber-physical **Dual-Core Headless SCADA Architecture** built on an Espressif ESP32 dual-core microcontroller paired with a Kotlin 2.2 / Jetpack Compose Material 3 Android SCADA client.

### Core Architectural Innovations
- **Dual-Core FreeRTOS Isolation:** Core 1 executes a deterministic 8-state Safety Finite State Machine (FSM), ultrasonic filtering, and non-blocking 500 ms valve lead-in/spin-down sequencing completely insulated from Core 0 Wi-Fi/Cloud telemetry latency.
- **Star-GND Inductive Protection:** Isolated 12V hydraulic stage with LM2596 regulated logic rails and 1N4007 flyback diodes across inlet/outlet solenoid valves achieving **zero ESP32 brownout resets** under inductive load shock.
- **Dual-Transport Cloud-to-LAN Auto-Failover:** Seamlessly switches between Firebase Cloud Firestore and direct OkHttp Local LAN WebSockets (**18 ms telemetry latency**) when internet connectivity drops.`,
    advancedData: {
      methodology: `## Cyber-Physical Engineering & Fault-Injection Verification

1. **4-Layer SCADA Design:** Physical hydraulic rig (12V pump, inlet/outlet solenoids with 1N4007 flyback diodes, YF-S201 Hall-effect flow turbine, AJ-SR04M ultrasonic transducer) -> ESP32 Pure Headless GPIO Matrix & Star-GND enclosure -> Firebase Cloud Firestore + deferred ESP32 NVS flash persistence -> Android Compose SCADA dashboard with Room DB v2.7 offline cache.
2. **Six Critical Safety Sequence Flows:** Automated fill cycle with 500 ms valve sequencing; dry-run detection & \`SAFE_LOCK\` shutdown; manual relay override with Dead-Head Guard interlock rejection; live two-point tank calibration with deferred NVS schema migration; Cloud-to-LAN WebSocket failover; and priority Emergency Stop interrupt.
3. **Exhaustive Validation:** 20 formal electrical, firmware, functional, network failover, and safety fault-injection test cases plus 19 automated Kotlin JVM/Robolectric SCADA unit tests.`,
      conclusion: `## Verification Outcomes

AquaIntel IoT v13.0 achieved a **100% pass rate across all 20 hardware/firmware/safety fault-injection tests**, zero brownout resets under inductive 12V pump shock, 18 ms Local LAN WebSocket telemetry latency, and instantaneous Dead-Head Guard interlock enforcement. The study proves that industrial-grade SCADA reliability is achievable on commercial off-the-shelf microcontrollers when governed by dual-core RTOS isolation and defensive electrical topology.`,
      metrics: [
        { label: 'Fault-Injection Suite', value: '20 / 20 (100%)', trend: 'Verified' },
        { label: 'Local LAN Failover', value: '18 ms', trend: 'Ultra-Low' },
        { label: 'Safety FSM States', value: '8 States', trend: 'Deterministic' },
        { label: 'Capstone Monograph', value: '70 Pages', trend: 'NIBM HNDSE' },
      ],
      figures: [
        { title: '4-Layer Cyber-Physical SCADA & Star-GND Topology', url: IMG.iot, hue: 'from-sky-700 to-slate-900' },
        { title: 'Dual-Core FreeRTOS Safety FSM & 500ms Valve Sequencing', url: IMG.network, hue: 'from-blue-700 to-slate-900' },
      ],
      dataSources: [
        { name: 'AquaIntel IoT v13.0 - Final Project Report (IoT Module).pdf', type: 'Academic Report (70p)', size: '9.2 MB', url: 'https://github.com/NimnaOfficial/Smart-WaterTank' },
        { name: 'Smart-WaterTank Firmware & Kotlin SCADA Repo', type: 'GitHub Repository', size: '1.1 MB', url: 'https://github.com/NimnaOfficial/Smart-WaterTank' },
      ],
      metadata: {
        writer: 'K.G.L. Sandanimne',
        contributors: ['D.D. Kandeepan', 'M.L.M. Arshath', 'J.H.N. Fernando'],
        startDate: '2026-07-24',
        endDate: '2026-12-16',
        topics: ['IoT SCADA', 'ESP32 FreeRTOS', 'Kotlin Compose', 'Safety FSM', 'Firebase Firestore', 'WebSockets'],
        explorerRating: '5.0',
        explorerViews: '18.2k',
      },
      routing: { targetRecent: true, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  // =========================================================================
  // 2. ALGORITHMIC SOCIAL MEDIA ADDICTION — N=322 IBM SPSS STUDY (docs/SC/)
  // =========================================================================
  {
    slug: 'algorithmic-social-media-digital-addiction-spss',
    title: 'The Impact of Algorithmic Social Media on Digital Media Addiction: An Empirical IBM SPSS Investigation (N = 322)',
    type: 'Mathematical Modeling',
    categorySlug: 'mathematical-modeling',
    heroImg: 'from-violet-900 via-purple-950 to-black',
    published: true,
    createdAt: '2026-11-12T10:00:00Z',
    content: `## Executive Overview

Over the past decade, digital media platforms have transitioned from voluntary, user-initiated **"pull" models** (explicit search, chronological RSS) to involuntary, platform-driven **"push" models** governed by deep neural recommendation engines, matrix factorization, collaborative filtering, and continuous client-side engagement telemetry.

This empirical sociotechnical study—conducted under the School of Computing & Engineering at NIBM Colombo (HDSE 26.1F, Statistics for Computing)—analyzes primary survey telemetry collected from **N = 322 respondents** (stored across \`SC_CWSurvey(Responses).xlsx\`, \`SC_CW_Analysis_Data.xlsx\`, and prepared IBM SPSS \`.sav\` / \`.spv\` datasets) to quantify the causal relationship between algorithmic curation, parasocial influencer attachment, and compulsive media consumption.

### Primary Statistical Finding
An Ordinary Least Squares (**OLS**) multiple linear regression model executed in **IBM SPSS Statistics 27** explains **51.8% of total variance** in digital media addiction (**R² = 0.518, F(4, 317) = 85.009, p < 0.001**), demonstrating that compulsive usage is fundamentally an engineered algorithmic architecture outcome rather than solely an individual self-regulation deficit.`,
    advancedData: {
      methodology: `## Empirical Survey & IBM SPSS v27 Analytical Pipeline

1. **Instrument & Sampling (N = 322):** Structured multi-construct Likert survey capturing demographics (age group, gender, occupation, Sinhala/English language preference, dominant platform: YouTube/TikTok/Instagram), **Algorithmic Feed Exposure** (auto-recommended feeds, Up Next clicks, auto-play retention, algorithm-triggered notification opens, post-intent session extension), and **Parasocial Influencer Attachment**.
2. **Data Hygiene & SPSS Preparation:** Raw Google Forms responses (\`SC_CWSurvey(Responses).xlsx\`) normalized into numeric Likert vectors (\`SC_CW_Analysis_Data.xlsx\`, \`SC_CW_Prepared.sav\`, \`SC_CW_Initial_Checks.spv\`) with reliability and assumption diagnostics.
3. **Four-Hypothesis Statistical Battery:**
   - **H1:** Pearson Chi-Square Test of Independence (platform modality vs compulsive exposure).
   - **H2:** One-Way ANOVA evaluating age-group invariance across addiction scores.
   - **H3:** Pearson Bivariate Correlation Matrix across algorithmic triggers and parasocial bonding.
   - **H4:** OLS Multiple Linear Regression predicting Digital Media Addiction index.`,
      conclusion: `## Sociotechnical Synthesis & Computing Mitigation Framework

Algorithmic autoplay, suggested-feed hooks, and notification triggers exert statistically massive, highly significant predictive effects (p < 0.001, R² = 0.518) across age demographics. The report specifies a multi-tiered computing mitigation framework advocating chronological-default feeds, friction-injected autoplay ceilings, transparent recommender auditing, and user-controlled curiosity quotas.`,
      metrics: [
        { label: 'Sample Size (N)', value: '322 Users', trend: 'Primary Survey' },
        { label: 'OLS Explained Variance', value: 'R² = 0.518', trend: '51.8% Variance' },
        { label: 'Regression F-Statistic', value: 'F(4,317)=85.01', trend: 'p < 0.001' },
        { label: 'Statistical Engine', value: 'IBM SPSS v27', trend: 'Verified' },
      ],
      figures: [
        { title: 'OLS Multiple Regression & Predictor Beta Weights (N=322)', url: IMG.stats, hue: 'from-violet-700 to-slate-900' },
        { title: 'Algorithmic Push vs. Parasocial Attachment Correlation Matrix', url: IMG.color, hue: 'from-purple-700 to-slate-900' },
      ],
      dataSources: [
        { name: 'SC_CWSurvey(Responses).xlsx & SC_CW_Analysis_Data.xlsx', type: 'Survey Dataset (N=322)', size: '102 KB', url: 'https://github.com/NimnaOfficial/StatisticsForComputing' },
        { name: 'SC_CW_Prepared.sav & SC_CW_Initial_Checks.spv', type: 'IBM SPSS v27 Archive', size: '212 KB', url: 'https://github.com/NimnaOfficial/StatisticsForComputing' },
        { name: 'StatisticsForComputing Full Academic Repository', type: 'GitHub Repository', size: '5.2 MB', url: 'https://github.com/NimnaOfficial/StatisticsForComputing' },
      ],
      metadata: {
        writer: 'K.G.L. Sandanimne',
        contributors: ['D.D. Kandeepan', 'M.V.U. Perera'],
        startDate: '2026-10-01',
        endDate: '2026-11-12',
        topics: ['Statistics', 'IBM SPSS', 'OLS Regression', 'ANOVA', 'Chi-Square', 'Algorithmic Curation'],
        explorerRating: '4.9',
        explorerViews: '14.9k',
      },
      routing: { targetRecent: true, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  // =========================================================================
  // 3. BEHAVIORAL MODELS OF HUMAN-SELECTED PASSWORDS (docs/deep-research-report.md)
  // =========================================================================
  {
    slug: 'behavioral-models-human-selected-passwords',
    title: 'Behavioral Models of Human-Selected Passwords: Cognitive Chunking, Policy Padding & ML Feature Taxonomy',
    type: 'Security Logs',
    categorySlug: 'security-logs',
    heroImg: 'from-emerald-900 via-teal-950 to-black',
    published: true,
    createdAt: '2026-11-05T10:00:00Z',
    content: `## Abstract

Human working memory is bounded to approximately **four semantic chunks**, causing users to construct credentials from high-meaning personal anchors rather than uniform random character distributions. Consequently, theoretical keyspace entropy collapses dramatically under real-world cognitive heuristics.

This deep-research synthesis formalizes the **Cognitive Heuristic Model of Password Generation**—decomposing human password creation into Anchor Selection, Policy Padding (~3.3 bits per appended digit), Orthographic/Leetspeak Mutation, and Spatial Keyboard Walks—and defines a structured **5-family machine-learning feature taxonomy** (Morphological, Sequential, Spatial, Orthographic, and Positional) for automated strength estimation and password-cracking defense.`,
    advancedData: {
      methodology: `## Cognitive Heuristic & Feature-Engineering Schema

1. **Heuristic Decomposition:** Models Anchor Selection (biographical/relational bases), Policy Padding (\`password\` -> \`Password1!\`, yielding only ~log₂10 ≈ 3.3 bits per trailing digit), and predictable orthographic substitutions.
2. **5-Family ML Feature Vector Specification:**
   - **Morphological:** length, character-class counts, dictionary root detection.
   - **Sequential:** Markov-chain and character n-gram transition probabilities.
   - **Spatial:** \`avg_key_distance\`, horizontal/vertical movement ratios, one-hand input flag, finger travel distance.
   - **Orthographic:** \`leet_substitution_count\`, \`vowel_drop_flag\`, case alternation, common substitution score.
   - **Positional:** \`uppercase_first_flag\`, \`digit_last_flag\`, \`symbol_last_flag\`, prefix/suffix non-letter lengths.`,
      conclusion: `## Security Design Takeaways

Composition rules without structural entropy validation fail because humans deterministically satisfy them via index-0 capitalization and trailing digits/symbols. Replacing naive composition checklists with ML-scored heuristic detectors and passphrase/passkey (FIDO2) adoption closes the human-entropy gap.`,
      metrics: [
        { label: 'Working Memory Bound', value: '~4 Chunks', trend: 'Cognitive Cap' },
        { label: 'Digit Padding Gain', value: '3.3 Bits', trend: 'Minimal' },
        { label: 'ML Feature Families', value: '5 Domains', trend: 'Structured' },
        { label: 'Source Specification', value: '11.6 KB MD', trend: 'Deep Report' },
      ],
      figures: [
        { title: '5-Domain Password Behavioral Feature Taxonomy', url: IMG.security, hue: 'from-emerald-700 to-slate-900' },
      ],
      dataSources: [
        { name: 'deep-research-report.md', type: 'Markdown Deep Research', size: '11.9 KB', url: 'https://csx-pedia.vercel.app/research' },
      ],
      metadata: {
        writer: 'K.G.L. Sandanimne',
        contributors: [],
        startDate: '2026-10-15',
        endDate: '2026-11-05',
        topics: ['Password Security', 'Cognitive Psychology', 'Feature Engineering', 'NIST 800-63B', 'Entropy'],
        explorerRating: '4.8',
        explorerViews: '12.7k',
      },
      routing: { targetRecent: true, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  // =========================================================================
  // 4–14. LUMINA UNIVERSAL UBUNTU WAYLAND DISPLAY SUITE (docs/refer/ — 11 PAPERS)
  // =========================================================================
  {
    slug: 'lumina-ubuntu-wayland-display-master-architecture',
    title: 'Lumina Master Architecture Specification: Universal Zero-Root Ubuntu Wayland Display Suite (GNOME 46–52+)',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-teal-900 via-cyan-950 to-black',
    published: true,
    createdAt: '2026-12-20T09:00:00Z',
    content: `## Master Architecture Specification

Synthesizing Deep Research Reports **DR-01 through DR-10** into a single conflict-free specification and phased implementation blueprint, **Lumina** is a zero-root, four-component Ubuntu Wayland display management suite targeting **Ubuntu 24.04 LTS (Noble, GNOME 46)**, **Ubuntu 26.04 LTS (Resolute, GNOME 50, Wayland-only)**, **Ubuntu 26.10 (Stonking, GNOME 51, Linux 7.3)**, and forward compatibility toward **Ubuntu 27.04–28.04 LTS (GNOME 52+)**.

### Four Isolated Components Over \`org.lumina.DisplayManager.v1\`
1. **\`lumina-displayd\`**: Single-threaded, Landlock-confined Rust background \`systemd --user\` daemon (<15 MB RSS) built on \`tokio\` + \`zbus 6\`.
2. **\`lumina-studio\`**: Color-neutral 18% gray GTK4 / Libadwaita Display Calibration & Control Studio.
3. **\`lumina-ctl\`**: Offline-capable recovery and automation CLI.
4. **\`lumina-display@lumina.dev\`**: Ultra-thin pure-GJS GNOME Shell extension (EGO review compliant, zero private prototype monkey-patching).

Every display capability is runtime-probed rather than version-hardcoded, zero background probes wake sleeping hybrid discrete GPUs from PCIe D3cold, and zero root daemons or setuid binaries are required.`,
    advancedData: {
      methodology: `## Conflict-Free Cross-Layer Synthesis (DR-01 to DR-10)

- **Compositor Control Plane (DR-01, DR-02):** Direct \`org.gnome.Mutter.DisplayConfig\` D-Bus integration paired with non-destructive 16-bit ICC \`vcgt\` profiles via \`colord\`.
- **Cross-Channel GPU Shaders (DR-03, DR-08):** On-demand Cogl/Clutter GLSL fragment shaders implementing Oklch luminance-preserving Hue Rotation and Skin-Protected Digital Vibrance with strict pipeline-order locking (<0.752 ΔE00 error).
- **Hardware & Power Resilience (DR-04, DR-05, DR-06, DR-07):** Three-tier EDID/DisplayID fingerprinting, 4-tier async DDC/CI brightness routing, multi-GPU hybrid D3cold hygiene, and 6-layer event-driven per-app automation.
- **Zero-Root Delivery (DR-09, DR-10):** Rust (9.04 vs 6.04 over C++23), native Launchpad PPA \`.deb\` packages with priority-60 \`TAG+="uaccess"\` udev rules, and VKMS ConfigFS QEMU automated QA.`,
      conclusion: `## Engineering Verdict

Lumina establishes a production-grade, upstream-aligned blueprint delivering NVIDIA-Control-Panel-class calibration, multi-monitor topology persistence, and zero-stutter brightness control across modern Wayland-only Ubuntu releases without compromising Linux kernel DRM Master security boundaries or hybrid laptop battery life.`,
      metrics: [
        { label: 'Synthesized Reports', value: 'DR-01..DR-10', trend: '10 Deep Specs' },
        { label: 'Rust Architecture Score', value: '9.04 / 10', trend: 'vs 6.04 C++23' },
        { label: 'Daemon Memory Target', value: '<15 MB RSS', trend: 'Landlock Safe' },
        { label: 'Target Ubuntu Span', value: '24.04 → 28.04', trend: 'GNOME 46–52+' },
      ],
      figures: [
        { title: 'Lumina Four-Component Session D-Bus Topology', url: IMG.linux, hue: 'from-teal-700 to-slate-900' },
        { title: 'Unified Color Calibration & Zero-D3cold Pipeline', url: IMG.color, hue: 'from-cyan-700 to-slate-900' },
      ],
      dataSources: [
        { name: 'Final Ubuntu Wayland Display Architecture Plan.docx', type: 'Master Spec (1,113 paras)', size: '1.14 MB', url: 'https://csx-pedia.vercel.app/research' },
      ],
      metadata: {
        writer: 'K.G.L. Sandanimne',
        contributors: [],
        startDate: '2026-12-01',
        endDate: '2026-12-20',
        topics: ['Wayland', 'Ubuntu', 'GNOME Mutter', 'Rust', 'GTK4', 'Color Science', 'Landlock'],
        explorerRating: '5.0',
        explorerViews: '19.4k',
      },
      routing: { targetRecent: true, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr01-mutter-displayconfig-dbus-gnome-46-51',
    title: 'DR-01: Mutter DisplayConfig D-Bus, gdctl & Cross-Version Evolution (GNOME 46 → 51+)',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-blue-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T18:00:00Z',
    content: `## Abstract

Engineering a universal Wayland display manager across Ubuntu 24.04 LTS (GNOME 46), Ubuntu 26.04 LTS (GNOME 50, Wayland-only), Ubuntu 26.10 (GNOME 51), and future GNOME 52+ requires direct integration with Mutter's session D-Bus service (\`org.gnome.Mutter.DisplayConfig\`) rather than shelling out to \`gdctl\`.

While \`GetCurrentState\` and \`ApplyMonitorsConfig\` wire signatures remain backward-compatible across GNOME 46–51, Mutter expanded capabilities additively through dictionary keys (\`color-mode\`, \`supported-color-modes\`, \`rgb-range\`, \`is-for-lease\`, \`refresh-rate-mode\`), dedicated luminance/backlight endpoints (\`SetLuminance\`, \`ResetLuminance\`, \`SetBacklight\`), and promotion of VRR and fractional framebuffer scaling to GNOME 50 defaults.`,
    advancedData: {
      methodology: `## D-Bus Adapter & Runtime Capability Probing

1. **Asymmetric Key Mapping:** Explicitly reconciles Mutter's asymmetric read/write dictionary keys (\`is-underscanning\` vs \`underscanning\`), undocumented \`rgb-range\` enums, and removed legacy stubs (\`ApplyConfiguration\`) still present in XML introspection.
2. **Persistence Coordination:** Handles \`<maxbpc>\` attributes confined exclusively to \`~/.config/monitors.xml\` with atomic persistence validation and rollback watchdogs.`,
      conclusion: `## Findings

Direct \`zbus 6\` D-Bus communication with runtime capability introspection guarantees forward compatibility through GNOME 52+ without fragile CLI parsing or version-hardcoded feature matrices.`,
      metrics: [
        { label: 'GNOME Compatibility', value: '46 → 52+', trend: 'Runtime Probed' },
        { label: 'Document Depth', value: '270 Paras', trend: '56 KB Spec' },
        { label: 'D-Bus Interface', value: 'DisplayConfig', trend: 'Direct IPC' },
      ],
      figures: [{ title: 'Mutter DisplayConfig Evolution (GNOME 46–51+)', url: IMG.linux, hue: 'from-blue-700 to-slate-900' }],
      dataSources: [{ name: 'DR-01_ Mutter DisplayConfig D-Bus, gdctl & Cross-Version Evolution.docx', type: 'Deep Research Report', size: '4.89 MB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-01', endDate: '2026-12-19', topics: ['Mutter', 'D-Bus', 'GNOME 50/51', 'Wayland', 'VRR'], explorerRating: '4.9', explorerViews: '11.2k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr02-wayland-color-management-v2-drm-pipeline',
    title: 'DR-02: Wayland Color Management v2, ICC vcgt, colord & Kernel 6.19+/7.x DRM Color Pipeline',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-indigo-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T17:00:00Z',
    content: `## Abstract

Across Wayland-only Ubuntu 26.04 LTS (GNOME 50, Linux 7.0) and Ubuntu 26.10 (GNOME 51, Linux 7.3), the Linux kernel DRM Master security boundary (\`drm_is_current_master()\`) rejects any external user-space process with \`-EACCES\` if it attempts direct CRTC \`GAMMA_LUT\`/\`CTM\` or Linux 6.19+ per-plane \`drm_colorop\` writes while Mutter owns the session.

DR-02 specifies a compositor-owned, two-phase per-monitor color calibration architecture combining zero-I/O interactive live previews with persistent, hardware-offloaded **non-destructive ICC \`vcgt\` profiles registered through \`colord\`** across Intel, AMD, and NVIDIA (R545+) GPUs.`,
    advancedData: {
      methodology: `## Two-Phase Color Calibration Pipeline

1. **Zero-I/O Slider Drag Phase:** Prevents \`colord\` SQLite churn and full Mutter ICC re-parsing during 60–240 Hz interactive calibration dragging.
2. **Persistent Commit Phase:** Synthesizes calibrated 16-bit ICC \`vcgt\` profiles registered to \`colord\` with forward migration hooks for Wayland \`wp_color_management_v1/v2\` and Kernel 7.x \`drm_colorop\` pipelines.`,
      conclusion: `## Findings

Non-destructive ICC \`vcgt\` composition via \`colord\` provides universal, DRM-Master-compliant hardware LUT offloading across Intel, AMD, and NVIDIA Wayland sessions today while remaining forward-compatible with Linux 7.x per-plane color operations.`,
      metrics: [
        { label: 'Kernel Pipeline', value: 'Linux 6.19–7.3', trend: 'drm_colorop' },
        { label: 'GPU Coverage', value: 'Intel/AMD/NV', trend: 'Universal' },
        { label: 'Document Depth', value: '287 Paras', trend: '6 Tables' },
      ],
      figures: [{ title: 'Mutter Compositor vs Kernel DRM Master Color Boundary', url: IMG.color, hue: 'from-indigo-700 to-slate-900' }],
      dataSources: [{ name: 'DR-02_ Wayland Color Management v2, ICC vcgt, colord & Kernel DRM.docx', type: 'Deep Research Report', size: '2.16 MB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-01', endDate: '2026-12-19', topics: ['Wayland Color', 'ICC vcgt', 'colord', 'Linux DRM', 'HDR'], explorerRating: '4.9', explorerViews: '10.8k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr03-clutter-shadereffect-glsl-digital-vibrance',
    title: 'DR-03: Real-Time Clutter.ShaderEffect GLSL Pipeline for Digital Vibrance, Saturation & Hue (GNOME 46–51+)',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-fuchsia-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T16:00:00Z',
    content: `## Abstract

One-dimensional hardware display LUTs (\`vcgt\` / DRM \`GAMMA_LUT\`) transform R, G, and B channels independently and cannot mathematically compute cross-channel luminance, selective chroma gain, or chromaticity rotations. Delivering NVIDIA-Control-Panel-class **Digital Vibrance**, linear saturation, and centered **-180° to +180° Hue Rotation** on Ubuntu Wayland requires an on-demand GPU fragment shader inside Mutter/Clutter.

DR-03 solves the defining **GNOME Shell 51 breaking change** (deletion of \`Shell.GLSLEffect\` in \`!4241\` and refactor of \`Clutter.ShaderEffect\` onto the \`Cogl.Snippet\` pipeline API) with a single production GJS extension spanning GNOME 46 through 51+.`,
    advancedData: {
      methodology: `## Runtime Capability Detection & Zero-Idle-Overhead Attachment

1. **Dual-API Snippet Dispatch:** Probes \`typeof Clutter.ShaderEffect.new_with_snippet === 'function'\` at runtime to execute one shared \`Cogl.SnippetHook.FRAGMENT\` post-hook across both GNOME 46–50 and GNOME 51+.
2. **Strict On-Demand Attachment:** Completely detaches fragment shaders when Vibrance == 50%, Saturation == 50%, and Hue == 0° so fullscreen games retain zero-overhead direct scanout.`,
      conclusion: `## Findings

A single Cogl post-hook shader payload delivers universal cross-GPU Digital Vibrance and Hue grading on Wayland while preserving direct scanout efficiency at neutral settings and surviving GNOME 51's Shell.GLSLEffect removal.`,
      metrics: [
        { label: 'Hue Range', value: '-180° to +180°', trend: 'Oklch Preserving' },
        { label: 'GNOME 51 Fix', value: 'Cogl.Snippet', trend: '!4241 Ready' },
        { label: 'Neutral Overhead', value: '0% (Detached)', trend: 'Direct Scanout' },
      ],
      figures: [{ title: 'On-Demand Cogl.Snippet GLSL Post-Hook Pipeline', url: IMG.color, hue: 'from-fuchsia-700 to-slate-900' }],
      dataSources: [{ name: 'DR-03_ Real-Time Clutter.ShaderEffect GLSL Pipeline.docx', type: 'Deep Research Report', size: '4.42 MB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-02', endDate: '2026-12-19', topics: ['GLSL', 'Clutter.ShaderEffect', 'Cogl.Snippet', 'Digital Vibrance', 'GNOME Shell'], explorerRating: '4.9', explorerViews: '12.1k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr04-multi-gpu-vendor-matrix-hybrid-prime',
    title: 'DR-04: Multi-GPU Vendor Matrix & Hybrid Graphics Engineering (Intel i915/xe, AMD amdgpu, NVIDIA 550–615 & PRIME)',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-orange-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T15:00:00Z',
    content: `## Abstract

Engineering a unified display stack across **Intel (\`i915\` and \`xe\`)**, **AMD (\`amdgpu\`)**, **NVIDIA (\`nvidia-drm\` 550.x–615.x)**, and hybrid iGPU+dGPU PRIME laptops requires mitigating three severe Linux graphics divergences documented as of December 2026:

1. **Asymmetric DRM/KMS Property Parity:** Across 10 standard display properties (\`Broadcast RGB\`, \`max bpc\`, \`Colorspace\`, \`HDR_OUTPUT_METADATA\`, \`VRR\`, \`underscan\`, \`scaling mode\`, \`LUT/CTM\`, \`COLOR_PIPELINE\`, wire format), Intel exposes **8/10**, AMD reaches **10/10** on Linux 7.3, while \`nvidia-drm\` omits **5/10** through branch 615.x.
2. **Linux 7.3 D3cold Regression:** A Linux 7.3 \`nullfs\` kthread change silently disables NVIDIA Runtime D3 (D3cold) on unpatched hybrid laptops.
3. **Zero-Wake Discovery Hygiene:** Naive \`open("/dev/dri/card*")\` or I2C probes inadvertently wake sleeping discrete GPUs, destroying laptop battery life.`,
    advancedData: {
      methodology: `## Multi-Vendor KMS Audit & D3cold Hygiene Protocol

- Mapped all 10 KMS connector/CRTC/plane properties across Intel i915/xe, AMD amdgpu (Linux 7.0–7.4), and NVIDIA open/proprietary branches 550.x–615.x.
- Designed sysfs-first PCI power-state guards (\`power/runtime_status\`) so display enumeration never triggers spurious dGPU wakeups on hybrid PRIME machines.`,
      conclusion: `## Findings

Hardware-neutral Wayland display managers must treat DRM/KMS properties as dynamically probed vendor capabilities rather than universal guarantees and enforce strict sysfs runtime-power gating before opening discrete GPU nodes.`,
      metrics: [
        { label: 'AMD amdgpu Parity', value: '10 / 10 Props', trend: 'Linux 7.3+' },
        { label: 'Intel i915/xe Parity', value: '8 / 10 Props', trend: 'Unified Engine' },
        { label: 'NVIDIA 615.x Parity', value: '5 / 10 Props', trend: 'Compositor Fallback' },
      ],
      figures: [{ title: 'Multi-Vendor Linux KMS Property & Hybrid PRIME Matrix', url: IMG.gpu, hue: 'from-orange-700 to-slate-900' }],
      dataSources: [{ name: 'DR-04_ Multi-GPU Vendor Matrix & Hybrid Graphics Engineering.docx', type: 'Deep Research Report', size: '4.81 MB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-03', endDate: '2026-12-19', topics: ['Linux KMS', 'NVIDIA', 'AMD amdgpu', 'Intel xe', 'PRIME D3cold'], explorerRating: '4.9', explorerViews: '11.6k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr05-edid-displayid-fingerprinting-topology-fsm',
    title: 'DR-05: Universal EDID/DisplayID Fingerprinting & Deterministic Multi-Monitor Topology State Machine',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-cyan-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T14:00:00Z',
    content: `## Abstract

Preserving per-monitor color profiles and multi-monitor layouts reliably across USB-C ports, Thunderbolt docks, DisplayPort MST hubs, and mixed HDMI/DP cabling fails under both Mutter's native \`MetaMonitorSpec\` (which embeds volatile connector strings like \`DP-4\` / \`DP-6\`) and naive full-EDID binary hashes (which mutate whenever FreeSync or link rates change).

DR-05 introduces a **three-tier deterministic \`DisplayFingerprint\`** derived from transport-invariant binary **EDID 1.4 and DisplayID 2.0** fields—paired with physical-port ancestry disambiguators (DP MST Relative Address suffixes & PCI bus paths) and a multi-source debounced hotplug FSM correlating Mutter, udev DRM netlink, UPower lid events, and \`systemd-logind\` sleep signals.`,
    advancedData: {
      methodology: `## Extended EDID/DisplayID Parsing & Hotplug FSM

- Parses beyond the 128-byte Base EDID (which caps at 4,095 px) into CTA-861 and DisplayID 2.0 extension blocks via \`libdisplay-info\` to extract accurate native resolution, millimeter PPI, HDR luminance ceilings, Adaptive Sync ranges, and HDMI RGB quantization flags.
- Correlates 4 asynchronous hotplug/power event streams through a debounced deterministic state machine preventing dock-replug layout thrashing.`,
      conclusion: `## Findings

Transport-invariant EDID/DisplayID fingerprinting coupled with MST path disambiguation achieves deterministic monitor identity persistence across arbitrary dock/cable reconnections.`,
      metrics: [
        { label: 'Identity Tiers', value: '3-Tier Hash', trend: 'Port-Invariant' },
        { label: 'Block Standard', value: 'EDID 1.4 + DID 2.0', trend: '>4K Ready' },
        { label: 'Event Streams', value: '4 Correlated', trend: 'Debounced FSM' },
      ],
      figures: [{ title: '3-Tier DisplayFingerprint & Debounced Dock Hotplug FSM', url: IMG.linux, hue: 'from-cyan-700 to-slate-900' }],
      dataSources: [{ name: 'DR-05_ Universal EDID,DisplayID Fingerprinting & Multi-Monitor Topology.docx', type: 'Deep Research Report', size: '1.97 MB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-04', endDate: '2026-12-19', topics: ['EDID 1.4', 'DisplayID 2.0', 'Thunderbolt MST', 'Wayland Topology'], explorerRating: '4.8', explorerViews: '9.9k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr06-universal-brightness-ddcci-async-pipeline',
    title: 'DR-06: Universal Brightness & DDC/CI Async Pipeline (Laptops, OLEDs, External Monitors & TVs)',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-amber-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T13:00:00Z',
    content: `## Abstract

Delivering stutter-free universal brightness and hardware contrast control across Ubuntu 24.04–26.10+ requires decoupling the **4.17–16.67 ms UI frame clock** (240–60 Hz) from mandatory **40–200 ms VESA DDC/CI I2C hardware waits** while respecting Mutter's unified \`MetaBacklight\` ownership introduced in GNOME 49–51.

DR-06 architects a **4-Tier Routing State Machine**:
- **Tier 1:** Mutter Native \`org.gnome.Mutter.DisplayConfig\` (\`SetBacklight\` / \`SetLuminance\`) for internal panels and HDR monitors.
- **Tier 2:** \`systemd-logind SetBrightness\` over sysfs on pre-GNOME 49 sessions.
- **Tier 3:** Isolated native \`/dev/i2c-*\` asynchronous latest-value coalescing worker for external SDR monitors.
- **Tier 4:** Graceful compositor \`SetLuminance\` / \`colord\` ICC \`vcgt\` fallback for TVs, projectors, DisplayLink adapters, and unresponsive DDC/CI sinks.`,
    advancedData: {
      methodology: `## Latest-Value Coalescing I2C Worker Architecture

- Replaces blocking \`ddcutil\` CLI subprocesses with a dedicated asynchronous \`/dev/i2c-*\` worker implementing latest-value coalescing, exponential retry backoff, and per-monitor VCP capability caching.
- Aligns with GNOME 51 persistent per-monitor backlight storage and upstream Linux atomic KMS \`LUMINANCE\` connector property drafts.`,
      conclusion: `## Findings

Four-tier hardware routing with asynchronous I2C coalescing eliminates UI slider stutter completely while guaranteeing uniform brightness control across laptops, OLED panels, desktop monitors, and HDMI TVs.`,
      metrics: [
        { label: 'Routing Tiers', value: '4 Tiers', trend: 'Universal Sink' },
        { label: 'UI Frame Clock', value: '4.17–16.67 ms', trend: '240–60 Hz Smooth' },
        { label: 'DDC/CI Wait Isolated', value: '40–200 ms', trend: 'Async Coalesced' },
      ],
      figures: [{ title: '4-Tier Universal Brightness & Async I2C Coalescing Pipeline', url: IMG.iot, hue: 'from-amber-700 to-slate-900' }],
      dataSources: [{ name: 'DR-06_ Universal Brightness & DDC,CI Async Pipeline.docx', type: 'Deep Research Report', size: '5.32 MB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-05', endDate: '2026-12-19', topics: ['DDC/CI', 'I2C Async', 'MetaBacklight', 'OLED', 'Wayland'], explorerRating: '4.9', explorerViews: '10.4k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr07-per-app-automation-power-refresh-context-engine',
    title: 'DR-07: Per-App Automation, Power-Aware Refresh Switching & Wayland Context Engine',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-emerald-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T12:00:00Z',
    content: `## Abstract

Creating a conflict-free Linux Wayland equivalent—and substantial superset—of Windows driver-level video/game color hooks requires replacing obsolete X11 polling with a **two-process event-driven Context & Automation Engine** spanning GNOME Shell 46–51.

An ultra-thin, signal-driven **GNOME Shell Observer Extension** extracts canonical window identity, fullscreen occupancy, stacking order, and logical-to-physical monitor mappings from Mutter with **zero polling**. Out-of-process, \`context-engined\` fuses compositor events with D-Bus telemetry from **UPower, systemd-logind, power-profiles-daemon, colord, SettingsDaemon.Color, SessionManager, MPRIS, and PipeWire** to evaluate a deterministic **six-layer, per-domain priority cascade**.`,
    advancedData: {
      methodology: `## Six-Layer Deterministic Priority Cascade

- Fuses 8 system D-Bus telemetry sources (battery state, AC plug, performance mode, fullscreen Steam/Proton games, PipeWire media playback, GNOME Night Light) without race conditions or profile oscillation.
- Automatically drops high-refresh panels (144/240 Hz -> 60 Hz) on battery while preserving game VRR and creative-suite color-accurate profiles on AC.`,
      conclusion: `## Findings

Zero-polling compositor observation combined with a deterministic multi-domain priority cascade eliminates automation flicker, protects GNOME Night Light interoperability, and extends hybrid laptop battery runtime.`,
      metrics: [
        { label: 'D-Bus Telemetry Feeds', value: '8 Daemons', trend: 'Zero-Polling' },
        { label: 'Priority Cascade', value: '6 Layers', trend: 'Deterministic' },
        { label: 'Document Depth', value: '233 Paras', trend: '73 KB Spec' },
      ],
      figures: [{ title: 'Two-Process Wayland Context Engine & 6-Layer Cascade', url: IMG.network, hue: 'from-emerald-700 to-slate-900' }],
      dataSources: [{ name: 'DR-07_ Per-App Automation, Power-Aware Refresh Switching.docx', type: 'Deep Research Report', size: '1.71 MB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-06', endDate: '2026-12-19', topics: ['Wayland Context', 'PipeWire', 'UPower', 'VRR Automation', 'D-Bus'], explorerRating: '4.9', explorerViews: '9.8k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr08-color-science-calibration-math-18-gray-gtk4',
    title: 'DR-08: Color Science, Calibration Mathematics & 18% Gray Studio UI Engineering (GTK4 / Libadwaita)',
    type: 'Mathematical Modeling',
    categorySlug: 'mathematical-modeling',
    heroImg: 'from-rose-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T11:00:00Z',
    content: `## Abstract

Achieving true colorimetric parity across an interactive RGB Tone Curve, a 16-bit ICC \`vcgt\` lookup table, and real-time GLSL preview/desktop shaders demands enforcing one closed-form mathematical pipeline across all three targets.

DR-08 decouples per-channel tonal shaping (**Digital Brightness**, **Piecewise Power S-Curve Contrast**, and **NVIDIA/Windows-convention Midtone Gamma**) from cross-channel chromatic transforms (**Oklch Luminance-Preserving Hue Rotation**, **Linear BT.709 Saturation**, and **Skin-Protected Selective Digital Vibrance with Constant-Lightness Gamut Clipping**). Quantizing to **4,096-entry 16-bit LUTs** holds worst-case near-black interpolation error to **0.752 CIEDE2000 (ΔE00)**—well below the 1.0 ΔE00 human perceptual threshold even at extreme gamma 2.80.`,
    advancedData: {
      methodology: `## Closed-Form Colorimetry & 18% Gray GTK4/Libadwaita UI

1. **Macro-Order Invariant Proof:** Demonstrates that reversing tonal vs chromatic execution order between preview and hardware CRTC LUT introduces up to **9.86 ΔE00** (mean **2.47 ΔE00** on ColorChecker24) of visible divergence—mandating strict pipeline-order locking and double-application prevention.
2. **18% Neutral Gray Studio UI:** Engineers an ASTM/ISO neutral 18% gray GTK4/Libadwaita (\`4.14–4.24\` / \`1.5–1.10\`) calibration workspace minimizing chromatic simultaneous-contrast bias during visual monitor grading.`,
      conclusion: `## Findings

Closed-form 4,096-entry 16-bit LUT quantization (<0.752 ΔE00) paired with Oklch constant-lightness gamut clipping and strict macro-order invariants delivers studio-grade calibration fidelity natively on Ubuntu GTK4.`,
      metrics: [
        { label: 'Worst-Case Error', value: '0.752 ΔE00', trend: '< 1.0 Threshold' },
        { label: 'Order Mismatch Avoided', value: '9.86 ΔE00', trend: 'Order Locked' },
        { label: 'LUT Precision', value: '4,096 × 16-bit', trend: 'ColorChecker24' },
        { label: 'Technical Tables', value: '16 Matrices', trend: '66 KB Spec' },
      ],
      figures: [{ title: 'Closed-Form Oklch Chromaticity & 4,096-Entry 16-bit Tone Curve', url: IMG.color, hue: 'from-rose-700 to-slate-900' }],
      dataSources: [{ name: 'DR-08_ Color Science, Calibration Mathematics & 18% Gray Studio UI.docx', type: 'Deep Research Report', size: '6.01 MB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-07', endDate: '2026-12-19', topics: ['Color Science', 'CIEDE2000', 'Oklch', 'ICC vcgt', 'GTK4', 'Libadwaita'], explorerRating: '5.0', explorerViews: '13.4k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr09-system-architecture-dbus-ipc-rust-vs-cpp',
    title: 'DR-09: System Architecture, D-Bus IPC Contract, Safety Watchdog & Rust vs. C++23 Quantitative Evaluation',
    type: 'Documentation',
    categorySlug: 'linux-display-engineering',
    heroImg: 'from-orange-950 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T10:00:00Z',
    content: `## Abstract

DR-09 performs a quantitative 10-point weighted engineering evaluation comparing **Rust** against **C++23** for a four-component Ubuntu Wayland display suite across Ubuntu 24.04 LTS, 26.04 LTS, and 26.10.

**Rust wins decisively at 9.04 vs. 6.04**, driven by three 2024–2026 Ubuntu ecosystem realities:
1. Official C++ Libadwaita bindings ceased following the March 2026 archival of \`libadwaitamm\`.
2. System C++ IPC/DDC dependencies suffer breaking ABI transitions between Ubuntu 24.04 and 26.04 (\`libsdbus-c++1 1.4\` -> \`libsdbus-c++2 2.2/2.3\`, \`libddcutil4\` -> \`libddcutil5\`).
3. Single-threaded \`tokio\` + \`zbus 6\` + \`gtk4-rs\` + \`libadwaita-rs\` delivers compile-time concurrency safety, **<15 MB daemon RSS**, and clean cross-release ABI continuity.`,
    advancedData: {
      methodology: `## Four-Component Process Isolation & Safety Watchdog

- Isolates all four components strictly across a versioned session D-Bus contract (\`org.lumina.DisplayManager.v1\`) to eliminate GNOME Shell compositor hangs and guarantee first-submission Extensions.gnome.org (EGO) review compliance.
- Implements a dead-man's-switch Display Safety Watchdog automatically reverting broken resolution/refresh/LUT commits after 15 seconds if operator confirmation is not received.`,
      conclusion: `## Findings

Rust (\`tokio\` + \`zbus 6\` + \`gtk4-rs\`) paired with an ultra-thin pure-GJS shell extension provides the lowest memory footprint, strongest ABI durability across Ubuntu LTS upgrades, and bulletproof display rollback safety.`,
      metrics: [
        { label: 'Weighted Rubric Score', value: '9.04 vs 6.04', trend: 'Rust Selected' },
        { label: 'Daemon Footprint', value: '<15 MB RSS', trend: 'Single-Thread' },
        { label: 'IPC Contract', value: 'zbus 6 D-Bus', trend: 'Versioned v1' },
      ],
      figures: [{ title: 'Rust vs C++23 Weighted Rubric & D-Bus Watchdog Architecture', url: IMG.compiler, hue: 'from-orange-700 to-slate-900' }],
      dataSources: [{ name: 'DR-09_ System Architecture, D-Bus IPC Contract, Safety Watchdog.docx', type: 'Deep Research Report', size: '932 KB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-08', endDate: '2026-12-19', topics: ['Rust vs C++23', 'zbus 6', 'tokio', 'D-Bus IPC', 'Safety Watchdog'], explorerRating: '4.9', explorerViews: '12.5k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'lumina-dr10-ubuntu-packaging-security-vkms-testing',
    title: 'DR-10: Zero-Root Ubuntu Packaging, Least-Privilege Security Hardening & Automated VKMS QEMU QA Pipeline',
    type: 'Security Logs',
    categorySlug: 'security-logs',
    heroImg: 'from-red-950 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-19T09:00:00Z',
    content: `## Abstract

Distributing, hardening, and continuously testing a multi-component Ubuntu Wayland display suite across Ubuntu 24.04 LTS, 26.04 LTS, and 26.10 with **zero root daemons and zero post-install reboots** requires navigating Linux kernel, systemd, and Ubuntu AppArmor constraints.

DR-10 proves why native **Launchpad PPA \`.deb\` packages** (mirrored to GitHub Releases) paired with a thin standalone EGO listing represent the only packaging vector capable of cleanly provisioning all six host interfaces—whereas strict Flatpak and Snap sandboxes cannot install host \`udev\` or \`modules-load.d\` rules or obtain dynamic \`/dev/i2c-*\` portals.`,
    advancedData: {
      methodology: `## Least-Privilege Security & 4-Tier Automated VKMS Pipeline

1. **Zero-Root Hardware Access:** Priority-60 active-seat \`udev TAG+="uaccess"\` rules (installed before \`73-seat-late.rules\`) scoped strictly to PCI display-class I2C adapters, paired with in-process Linux **Landlock LSM** confinement and \`systemd --user\` sandboxing.
2. **Automated QEMU VKMS QA:** Runs \`autopkgtest\` inside virtualized Ubuntu VMs using **Linux VKMS ConfigFS** + \`edid_override\` virtual monitors to assert hotplug transitions, \`kernel.apparmor_restrict_unprivileged_userns=1\`, zero AppArmor \`DENIED\` audit records, Landlock \`EACCES\` enforcement, and clean \`apt purge\` lifecycles.`,
      conclusion: `## Findings

Combining native PPA \`.deb\` packaging, priority-60 \`uaccess\` udev rules, in-process Landlock confinement, and headless VKMS ConfigFS QEMU testing achieves enterprise security hardening with zero root privileges.`,
      metrics: [
        { label: 'Root Daemons', value: '0 (Zero-Root)', trend: 'Landlock + uaccess' },
        { label: 'QA Hardware Emulation', value: 'VKMS ConfigFS', trend: 'QEMU autopkgtest' },
        { label: 'Document Depth', value: '626 Paras', trend: '8 Tables' },
      ],
      figures: [{ title: 'Zero-Root uaccess + Landlock Security & VKMS CI Matrix', url: IMG.security, hue: 'from-red-700 to-slate-900' }],
      dataSources: [{ name: 'DR-10_ Ubuntu Packaging, Least-Privilege Security & Automated VKMS Testing.docx', type: 'Deep Research Report', size: '269 KB', url: 'https://csx-pedia.vercel.app/research' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-09', endDate: '2026-12-19', topics: ['Ubuntu PPA', 'Landlock LSM', 'AppArmor', 'udev uaccess', 'VKMS ConfigFS'], explorerRating: '4.9', explorerViews: '10.6k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  // =========================================================================
  // 15–26. NETC PROGRAMMING LANGUAGE & COMPILER RESEARCH (docs/research/ R1–R12)
  // =========================================================================
  {
    slug: 'netc-r1-ownership-and-resource-models-mvsl',
    title: 'NetC R1: Memory & Resource Management Architecture — The NetC-MVS+L Hybrid Ownership Specification',
    type: 'Documentation',
    categorySlug: 'systems-compilers',
    heroImg: 'from-rose-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-15T12:00:00Z',
    content: `## Abstract

For an independent networking, cybersecurity, and freestanding systems language whose compiler is built from scratch in ISO C11, R1 specifies **NetC-MVS+L**: a three-tier hybrid memory and resource architecture combining:
1. **Hylo-style Mutable Value Semantics (MVS)** as the default zero-GC memory model.
2. **Non-escapable second-class views** (\`view\` structs, \`Span\`, \`MutSpan\`) inspired by Austral's lexical borrow scopes and Swift's \`~Escapable\` types.
3. **Opt-in True Linear Types (\`linear\`)** reserved for security-critical resources (cryptographic nonces, secret keys, completion I/O tokens, and protocol typestates).

This hybrid completely bypasses the multi-year complexity cliff of lifetime-polymorphic generics and Polonius/NLL borrow solvers while guaranteeing compile-time memory safety, zero-copy packet slicing, and freestanding kernel compatibility.`,
    advancedData: {
      methodology: `## Comparative Ownership Analysis & Disjoint Tree Invariants

- Evaluates Rust NLL/Polonius, Hylo MVS, Austral linear types, and Swift \`~Escapable\` projections against C11 compiler implementation complexity budgets.
- Forbids storing borrowed references inside heap-escapable structs, replacing arbitrary reference graphs with disjoint ownership trees, scoped projections, arenas, typed generational handles, and auditable \`unsafe\` MMIO blocks.`,
      conclusion: `## Findings

NetC-MVS+L delivers deterministic non-GC memory safety, linear nonce/key enforcement, and zero-copy packet slices within an implementable C11 static bitset checker.`,
      metrics: [
        { label: 'Ownership Model', value: 'NetC-MVS+L', trend: '3-Tier Hybrid' },
        { label: 'Garbage Collection', value: 'Zero GC', trend: 'Deterministic' },
        { label: 'Specification Size', value: '30 Pages', trend: 'R1 Monograph' },
      ],
      figures: [{ title: 'NetC-MVS+L Three-Tier Ownership & Linear Resource Model', url: IMG.compiler, hue: 'from-rose-700 to-slate-900' }],
      dataSources: [{ name: 'R1_NetC Ownership and Resource Models.pdf', type: 'Research Paper (30p)', size: '2.27 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-21', endDate: '2026-12-15', topics: ['NetC', 'Mutable Value Semantics', 'Linear Types', 'Memory Safety', 'C11'], explorerRating: '5.0', explorerViews: '13.2k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r2-phase1-core-language-design-frontend',
    title: 'NetC R2: Phase 1 Core Language Design, LL(1)+Pratt Grammar & Host/Wire Type Boundary Specification',
    type: 'Documentation',
    categorySlug: 'systems-compilers',
    heroImg: 'from-red-900 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-15T11:00:00Z',
    content: `## Abstract

R2 formalizes NetC Phase 1 around four interlocking frontend invariants:
1. A strictly **LL(1) recursive-descent outer grammar** paired with a deterministic **Pratt expression parser** guaranteeing zero lexer feedback hacks and clean brace-delimited extension points for Protocol DSLs.
2. A hard type-level boundary between host layouts (\`@repr\`) and MSB-0 wire layouts (\`@wire\`), enforcing trap-by-default integer arithmetic, immutable zero-copy \`Bytes\`-to-\`Text\` UTF-8 validation, and nominal separation of memory addresses (\`VirtAddr\`, \`PhysAddr\`, \`Volatile<*T>\`) from network addresses (\`IPv4\`, \`IPv6\`, \`MACAddr\`).
3. Zero-allocation recoverable error propagation (\`attempt\` / \`errdefer\`) via a dedicated error-tag register calling convention and caller-stack return-trace ring buffer.
4. Dual-backend polymorphism combining monomorphization + ICF on native targets with layout-shape stenciling + witness dictionaries on the bytecode VM.`,
    advancedData: {
      methodology: `## Frontend Language Semantics & Dual Polymorphism

- Eliminates C/C++ typedef ambiguity via unambiguous LL(1) keyword-led declarations and deterministic operator precedence tables.
- Unifies hosted userspace and freestanding kernel error handling under one zero-heap-allocation \`attempt\`/\`errdefer\` ABI.`,
      conclusion: `## Findings

Enforcing strict \`@repr\` vs \`@wire\` separation and trap-by-default arithmetic at the language syntax/type boundary neutralizes integer overflow and endianness bugs before IR lowering even begins.`,
      metrics: [
        { label: 'Parser Class', value: 'LL(1) + Pratt', trend: 'Zero Feedback' },
        { label: 'Wire Safety', value: '@repr vs @wire', trend: 'Nominal Types' },
        { label: 'Specification Size', value: '35 Pages', trend: 'R2 Monograph' },
      ],
      figures: [{ title: 'NetC Frontend Grammar & Dual-Backend Polymorphism Strategy', url: IMG.compiler, hue: 'from-red-700 to-slate-900' }],
      dataSources: [{ name: 'R2_NetC Phase 1 Language Design.pdf', type: 'Research Paper (35p)', size: '2.56 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-22', endDate: '2026-12-15', topics: ['Language Design', 'Pratt Parser', 'Error ABI', 'Wire Types', 'NetC'], explorerRating: '4.9', explorerViews: '11.5k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r3-data-oriented-c11-compiler-architecture-nac',
    title: 'NetC R3: Data-Oriented ISO C11 Compiler Architecture for NAC (libnac) & Language Server Engine',
    type: 'Documentation',
    categorySlug: 'systems-compilers',
    heroImg: 'from-amber-950 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-15T10:00:00Z',
    content: `## Abstract

Transitioning the NetC Advanced Compiler (**NAC**) from a bootstrap prototype into a production batch compiler and reusable **Language Server Protocol (\`netc-lsp\`)** engine requires replacing pointer-linked heap ASTs with **lifetime-partitioned virtual-memory arenas**, **compact 32-bit index handles**, **Struct-of-Arrays (SoA) node pools (~13 bytes/node)**, a **Swiss Table string interner (\`rapidhash\`)**, and a zero-global-state \`NacContext\`.

Three invariants govern \`libnac\`: (1) memory lifetimes map strictly to compilation phases enabling **O(1) bulk reclamation**; (2) hot data structures never store cold metadata (tokens carry byte offsets rather than line/column pairs); and (3) strict ISO C11 safety is enforced mechanically via single-field newtype index structs, ASan/Valgrind manual arena poisoning, OpenSSF hardening flags, and libFuzzer/AFL++ harnesses.`,
    advancedData: {
      methodology: `## Data-Oriented Compiler Memory Engineering

- Replaces 64-bit pointers with dense 32-bit typed index handles inside 4 GiB virtual byte-space SourceMaps and SoA AST pools.
- Shares identical immutable per-file snapshots across both batch \`nac\` compilation and long-lived incremental \`netc-lsp\` IDE sessions with zero global locks.`,
      conclusion: `## Findings

Data-oriented arena memory layout maximizes L1/L2 cache density, eliminates per-node destructor traversal, and allows one unified ISO C11 library (\`libnac\`) to power both CLI builds and sub-millisecond LSP diagnostics.`,
      metrics: [
        { label: 'AST Node Density', value: '13 B / node', trend: 'SoA + 32-bit Idx' },
        { label: 'Reclamation Complexity', value: 'O(1) Bulk', trend: 'VM Arenas' },
        { label: 'Specification Size', value: '41 Pages', trend: 'R3 Monograph' },
      ],
      figures: [{ title: 'libnac Virtual-Memory Arena & SoA AST Architecture', url: IMG.compiler, hue: 'from-amber-700 to-slate-900' }],
      dataSources: [{ name: 'R3_Data-Oriented C11 Compiler Architecture.pdf', type: 'Research Paper (41p)', size: '1.62 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-23', endDate: '2026-12-15', topics: ['Compiler Architecture', 'Data-Oriented Design', 'ISO C11', 'SoA AST', 'LSP'], explorerRating: '5.0', explorerViews: '12.9k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r4-intermediate-representation-nir-architecture',
    title: 'NetC R4: Two-Tier Intermediate Representation Architecture (NIR-H CFG → NIR-L Provenance SSA)',
    type: 'Documentation',
    categorySlug: 'systems-compilers',
    heroImg: 'from-indigo-950 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-15T09:00:00Z',
    content: `## Abstract

Keeping NetC's sandboxed \`.ncb\` bytecode virtual machine and bare-metal native x86-64/ARM64/eBPF backends **bit-for-bit semantically identical** requires a two-tier C11 Intermediate Representation (**NIR**):
- **NIR-H (High-Level Place CFG):** Non-SSA control-flow graph isolating NetC-MVS+L ownership checking, capability attenuation, drop elaboration, and Protocol DSL desugaring over structured memory places.
- **NIR-L (Low-Level Block-Parameter SSA):** Arena-indexed, UB-free SSA convergence layer consumed identically by all backends.

NIR-L models pointers as **non-integral, provenance-carrying values (\`ptr != int\`)**—native targets erase provenance for flat 64-bit zero-overhead registers while the \`.ncb\` VM tracks allocation bounds, permissions, and liveness in a disjoint shadow provenance table.`,
    advancedData: {
      methodology: `## UB-Free SSA Convergence & Shadow Provenance

- Eliminates silent C-style undefined behavior through explicit wrapping two's-complement arithmetic, explicit overflow traps, and explicit endianness conversions.
- Preserves identical struct offsets, pointer widths, and wire layouts between sandboxed VM execution and native machine code.`,
      conclusion: `## Findings

Splitting high-level ownership/protocol verification (NIR-H) from canonical UB-free block-parameter SSA (NIR-L) guarantees deterministic semantic parity across sandboxed VMs, native CPUs, and kernel eBPF.`,
      metrics: [
        { label: 'IR Architecture', value: '2-Tier (H → L)', trend: 'Block-Param SSA' },
        { label: 'Pointer Model', value: 'Provenance', trend: 'ptr != int' },
        { label: 'Specification Size', value: '35 Pages', trend: 'R4 Monograph' },
      ],
      figures: [{ title: 'NIR-H to NIR-L Lowering & Dual-Backend Parity Contract', url: IMG.compiler, hue: 'from-indigo-700 to-slate-900' }],
      dataSources: [{ name: 'R4_NetC Intermediate Representation Architecture.pdf', type: 'Research Paper (35p)', size: '2.73 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-24', endDate: '2026-12-15', topics: ['SSA IR', 'Pointer Provenance', 'NIR', 'Compiler Mid-End', 'NetC'], explorerRating: '4.9', explorerViews: '11.1k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r5-vm-and-ncb-bytecode-architecture',
    title: 'NetC R5: Typed 32-Bit Register Virtual Machine & .ncb Proof-Carrying Bytecode Architecture',
    type: 'Documentation',
    categorySlug: 'systems-compilers',
    heroImg: 'from-purple-950 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-15T08:00:00Z',
    content: `## Abstract

To execute hosted networking and security tooling with deterministic non-GC resource lifetimes, zero-copy async I/O, and linear-time untrusted module verification, R5 specifies the **NetC VM**: a **typed, fixed-width 32-bit register-based virtual machine** (256 virtual 64-bit register slots per frame) driven by a tiered C11 **tail-call threaded interpreter (\`musttail\` + \`preserve_none\`)** with portable fallbacks to computed goto and ISO C11 switch dispatch.

Lowering directly from SSA NIR into virtual registers eliminates **47%–58% of executed/emitted instructions** compared to stack-based VMs (where >40% of JVM instructions are local-variable loads/stores).`,
    advancedData: {
      methodology: `## Two-Plane Memory & Single-Pass O(n) Verifier

- **Two-Plane Memory Model:** Pairs guarded linear memory with a 64-bit generational handle table exposed uniformly via 16-byte bounds-checked slice views (\`nc_slice_t\`) spanning linear memory, \`io_uring\` buffer rings, AF_XDP UMEM frames, and \`memfd_secret\` key vaults.
- **Load-Time Verification:** Synthesizes Java split-verification certificates and WebAssembly single-pass validation into an **O(n) proof-carrying abstract interpreter** before instruction 0 executes.`,
      conclusion: `## Findings

A typed register-based \`.ncb\` VM delivers near-native dispatch efficiency, strict O(n) untrusted bytecode verification, and zero-copy interoperability with Linux kernel packet rings and secret memory vaults.`,
      metrics: [
        { label: 'Instruction Reduction', value: '47% – 58%', trend: 'vs Stack VMs' },
        { label: 'Register Window', value: '256 × 64-bit', trend: 'Fixed 32-bit ISA' },
        { label: 'Bytecode Verifier', value: 'O(n) Single-Pass', trend: 'Proof-Carrying' },
        { label: 'Specification Size', value: '46 Pages', trend: 'R5 Monograph' },
      ],
      figures: [{ title: 'NetC 32-Bit Register VM & Two-Plane nc_slice_t Memory Model', url: IMG.compiler, hue: 'from-purple-700 to-slate-900' }],
      dataSources: [{ name: 'R5_NetC VM and Bytecode Architecture.pdf', type: 'Research Paper (46p)', size: '2.81 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-25', endDate: '2026-12-15', topics: ['Virtual Machine', 'Register Bytecode', 'musttail', 'Bytecode Verifier', 'memfd_secret'], explorerRating: '5.0', explorerViews: '12.4k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r6-native-compiler-backend-blueprint',
    title: 'NetC R6: Zero-LLVM Native x86-64/ARM64 Code-Generation Backend Blueprint in ISO C11',
    type: 'Documentation',
    categorySlug: 'systems-compilers',
    heroImg: 'from-slate-800 via-zinc-900 to-black',
    published: true,
    createdAt: '2026-12-15T07:00:00Z',
    content: `## Abstract

R6 blueprints a self-contained, zero-LLVM native code-generation backend written directly in ISO C11 targeting **65%–80% of \`gcc -O2\` scalar performance** within **15,000–32,000 lines of C11**, maintaining rapid debug compile speeds and strict ABI/hardware-isolation contracts across Application, Systems, and Freestanding Kernel/Driver profiles.

The pipeline unites a **QBE-inspired SSA mid-end**, a **Zig-style target Legalize pass**, a **Wimmer–Franz SSA linear scan register allocator** (supporting lifetime holes, fixed-register intervals, and loop-aware splitting), and phased GNU/GAS (\`.s\`) -> direct ELF64 relocatable object (\`.o\`) emission.`,
    advancedData: {
      methodology: `## Dual Native Backend + Freestanding C11 Differential Oracle

- Ships a strict, UB-free freestanding C11 backend bridge alongside Phase 1 native x86-64 emission to act simultaneously as a continuous differential-testing oracle against GCC/Clang, an immediate ARM64/RISC-V execution path, an apples-to-apples \`-O2\` benchmark baseline, and a compilation route for out-of-tree Linux \`.ko\` kernel modules.`,
      conclusion: `## Findings

Combining a compact QBE-scale SSA backend with Wimmer-Franz register allocation and a freestanding C11 oracle yields fast, auditable native compilation free from multi-million-line LLVM build dependencies.`,
      metrics: [
        { label: 'Scalar Speed Target', value: '65–80% gcc -O2', trend: 'Zero-LLVM' },
        { label: 'Codebase Budget', value: '15–32k LOC', trend: 'ISO C11' },
        { label: 'Register Allocator', value: 'Wimmer–Franz', trend: 'SSA Linear Scan' },
        { label: 'Specification Size', value: '50 Pages', trend: 'R6 Monograph' },
      ],
      figures: [{ title: 'Zero-LLVM Native Codegen & Differential C11 Oracle Pipeline', url: IMG.compiler, hue: 'from-slate-700 to-zinc-900' }],
      dataSources: [{ name: 'R6_NetC Native Compiler Backend Blueprint.pdf', type: 'Research Paper (50p)', size: '2.37 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-26', endDate: '2026-12-15', topics: ['Code Generation', 'x86-64', 'ARM64', 'Register Allocation', 'ELF64', 'Zero-LLVM'], explorerRating: '5.0', explorerViews: '13.6k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r7-declarative-networking-protocol-dsl',
    title: 'NetC R7: Declarative Zero-Copy Networking & Protocol Parser DSL with Compile-Time Anti-DoS Proofs',
    type: 'Security Logs',
    categorySlug: 'systems-compilers',
    heroImg: 'from-cyan-950 via-blue-950 to-black',
    published: true,
    createdAt: '2026-12-15T06:00:00Z',
    content: `## Abstract

Standalone binary parser generators impose structural trade-offs: Zeek Spicy incurs heavy fiber runtime overhead, Kaitai Struct/Deku allocate owned heap trees defeating zero-copy packet processing, EverParse requires external theorem-prover orchestration, and DaeDaLus leaves C++ FFI wrappers unverified.

R7 eliminates the host-compiler boundary by lowering declarative **\`protocol\` and \`fsm\` blocks directly into NIR**—compiling a single source-of-truth specification into contiguous **zero-copy XDP/DPDK packet views**, zero-allocation stackless resumable TCP streaming decoders, **compile-time anti-DoS termination proofs**, typestate-enforced session machines, and synchronized security fuzzing/dissector artifacts.`,
    advancedData: {
      methodology: `## Effect-Typed Streamability & Liquid Refinement Proofs

- Tags every protocol declaration with explicit resource effects (\`Streamable\`, \`BoundedWindow(N)\`, or \`ContiguousOnly\`).
- Discharges non-zero loop progress and bounded recursion statically via liquid refinement inference, eliminating algorithmic-complexity parser DoS vulnerabilities at compile time.`,
      conclusion: `## Findings

Embedding declarative protocol parsing directly into NIR unifies line-rate zero-copy packet inspection with static anti-DoS termination guarantees and zero FFI boundary impedance.`,
      metrics: [
        { label: 'Allocation Overhead', value: 'Zero-Copy', trend: 'XDP/DPDK Ready' },
        { label: 'Anti-DoS Proof', value: 'Compile-Time', trend: 'Liquid Refinements' },
        { label: 'Specification Size', value: '43 Pages', trend: 'R7 Monograph' },
      ],
      figures: [{ title: 'Single-Source Protocol DSL Lowering into Zero-Copy NIR & FSMs', url: IMG.network, hue: 'from-cyan-700 to-slate-900' }],
      dataSources: [{ name: 'R7_NetC Protocol DSL Architecture.pdf', type: 'Research Paper (43p)', size: '2.23 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-27', endDate: '2026-12-15', topics: ['Protocol DSL', 'Zero-Copy Parsing', 'Anti-DoS', 'Typestate FSM', 'NetC'], explorerRating: '4.9', explorerViews: '11.9k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r8-async-io-runtime-asynccore-packetcore',
    title: 'NetC R8: AsyncCore, NetCore & PacketCore — Linear-Token Completion I/O (io_uring, IOCP, AF_XDP)',
    type: 'Documentation',
    categorySlug: 'systems-compilers',
    heroImg: 'from-blue-950 via-indigo-950 to-black',
    published: true,
    createdAt: '2026-12-15T05:00:00Z',
    content: `## Abstract

Retrofitting completion-based kernel I/O (\`io_uring\`, Windows IOCP) and kernel-bypass packet rings (\`AF_XDP\`) onto readiness-based borrowed-buffer APIs (\`&mut [u8]\`) causes catastrophic use-after-free races on cancelled operations.

R8 designs NetC's execution model from first principles around **Linear-Token Completion Buffer Ownership**, **NIR stackless coroutine state machines (~256 bytes/connection)**, first-class structured concurrency, and a **thread-per-core "shared-something" executor** spanning Linux (\`io_uring\`/\`epoll\`), BSD/macOS (\`kqueue\`), and Windows (\`IOCP\`/\`RIO\`).`,
    advancedData: {
      methodology: `## Linear Buffer Ownership & Per-Core Orphan Slab

1. **In-Flight Ownership Transfer:** Every submitted I/O operation consumes a memory-stable linear token (\`Buffer\`, \`RegisteredBuf\`, \`PbufToken\`, \`ZcrxToken\`, or \`UmemFrame\`) and returns it solely on kernel completion.
2. **Safe Cancellation:** A per-core **Orphan Slab** defers memory reclamation until the terminal kernel CQE (including \`IORING_CQE_F_NOTIF\` zero-copy send release) arrives, making cancellation use-after-free mathematically impossible.`,
      conclusion: `## Findings

Linear completion buffer ownership paired with NIR stackless coroutines achieves true zero-copy kernel-bypass throughput without sacrificing deterministic memory safety on cancellation.`,
      metrics: [
        { label: 'Coroutine Footprint', value: '~256 B / Conn', trend: 'Pinned NIR FSM' },
        { label: 'Kernel Backends', value: 'io_uring / AF_XDP', trend: '+ IOCP / kqueue' },
        { label: 'Specification Size', value: '40 Pages', trend: 'R8 Monograph' },
      ],
      figures: [{ title: 'Linear-Token Completion I/O & Per-Core Orphan Slab Lifecycle', url: IMG.network, hue: 'from-blue-700 to-slate-900' }],
      dataSources: [{ name: 'R8_NetC Async I_O Runtime Architecture.pdf', type: 'Research Paper (40p)', size: '2.64 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-28', endDate: '2026-12-15', topics: ['io_uring', 'AF_XDP', 'Async Runtime', 'Thread-Per-Core', 'Zero-Copy'], explorerRating: '5.0', explorerViews: '12.3k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r9-security-capability-architecture-landlock',
    title: 'NetC R9: Security & Capability Architecture — Compile-Time Authority & Landlock/seccomp-BPF Confinement',
    type: 'Security Logs',
    categorySlug: 'security-logs',
    heroImg: 'from-red-900 via-rose-950 to-black',
    published: true,
    createdAt: '2026-12-15T04:00:00Z',
    content: `## Abstract

NetC enforces least privilege across two orthogonal trust boundaries:
1. A **compile-time hybrid capability system** eliminating ambient authority and blocking non-transitive supply-chain privilege escalation inside third-party \`NetPM\` packages.
2. A **kernel-authoritative runtime confinement compiler** lowering static capability closures into unprivileged Linux sandboxes (**\`PR_SET_NO_NEW_PRIVS\`**, **Landlock LSM ABI v1–v12**, **\`seccomp-bpf\`**, and irreversible POSIX capability drops) before a single byte of untrusted network traffic is parsed.

Every compiled \`.ncb\` module and native ELF binary embeds a tamper-evident **\`.note.netc.caps\`** manifest auditable pre-execution via \`netc inspect <binary>\`, alongside compile-time and kernel-layer **CIDR target-scope guardrails** for authorized security testing tools.`,
    advancedData: {
      methodology: `## Dual-Boundary Capability Compilation

- Recognizes that language-level capability safety ends at native FFI, \`dlopen\`, or inline assembly boundaries—therefore automatically lowering compiler-proved capability sets into irreversible Linux kernel sandboxes at process startup.
- Eliminates manifest drift by synthesizing \`.note.netc.caps\` directly from verified NIR call graphs.`,
      conclusion: `## Findings

Bridging compile-time non-transitive capability proofs with automatic Landlock/seccomp-BPF lowering neutralizes both supply-chain backdoors and post-exploitation lateral movement.`,
      metrics: [
        { label: 'Kernel Sandbox', value: 'Landlock v12', trend: '+ seccomp-bpf' },
        { label: 'Audit Manifest', value: '.note.netc.caps', trend: 'Tamper-Evident' },
        { label: 'Specification Size', value: '35 Pages', trend: 'R9 Monograph' },
      ],
      figures: [{ title: 'Compile-Time Capability Closure to Linux Landlock/seccomp Lowering', url: IMG.security, hue: 'from-red-700 to-slate-900' }],
      dataSources: [{ name: 'R9_NetC Security Capability Architecture.pdf', type: 'Research Paper (35p)', size: '2.94 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-29', endDate: '2026-12-15', topics: ['Capability Security', 'Landlock LSM', 'seccomp-bpf', 'Supply-Chain', 'ELF Notes'], explorerRating: '5.0', explorerViews: '14.1k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r10-ebpf-xdp-backend-architecture',
    title: 'NetC R10: Direct NIR-to-eBPF/XDP ELF Backend Architecture in ISO C11 (RFC 9669)',
    type: 'Security Logs',
    categorySlug: 'systems-compilers',
    heroImg: 'from-emerald-950 via-cyan-950 to-black',
    published: true,
    createdAt: '2026-12-15T03:00:00Z',
    content: `## Abstract

R10 establishes the architectural blueprint for compiling NetC directly to **Linux eBPF and XDP** via a custom **NIR-to-eBPF ELF backend written in ISO C11**—bypassing LLVM/Clang entirely.

Because the standardized eBPF ISA (**RFC 9669**, 10 general-purpose 64-bit registers + read-only stack frame pointer) is compact and orthogonal, NetC lowers SSA NIR straight into standard \`EM_BPF\` ELF object files (\`.o\`) complete with BTF-defined \`.maps\`, \`.BTF\`, \`.BTF.ext\`, and license sections loadable via \`libbpf\` or raw \`bpf(2)\`. Owning the backend treats **Linux kernel eBPF verifier provability as a first-class compiler invariant**, eliminating general-purpose C compiler optimizations that break verifier bounds tracking.`,
    advancedData: {
      methodology: `## Verifier-Aware RFC 9669 Code Generation

- Emits verifier-friendly register bounds proofs directly from NetC's Protocol DSL and NIR refinement types.
- Targets NIC-driver XDP execution prior to \`sk_buff\` allocation (achieving **24–38 Mpps per core** drop baselines with atomic zero-downtime live replacement and zero kernel-panic exposure).`,
      conclusion: `## Findings

A dedicated C11 NIR-to-eBPF backend outperforms LLVM-mediated C compilation on verifier reliability while bringing NetC's zero-copy Protocol DSL straight into 24–38 Mpps Linux kernel datapaths.`,
      metrics: [
        { label: 'XDP Throughput', value: '24–38 Mpps', trend: 'Per-Core Drop' },
        { label: 'ISA Standard', value: 'RFC 9669 eBPF', trend: 'EM_BPF + BTF' },
        { label: 'Specification Size', value: '33 Pages', trend: 'R10 Monograph' },
      ],
      figures: [{ title: 'Direct NIR-to-eBPF RFC 9669 ELF & Verifier-Invariant Pipeline', url: IMG.network, hue: 'from-emerald-700 to-slate-900' }],
      dataSources: [{ name: 'R10_NetC eBPF_XDP Backend Architecture.pdf', type: 'Research Paper (33p)', size: '1.08 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-11-30', endDate: '2026-12-15', topics: ['eBPF', 'XDP', 'RFC 9669', 'BTF', 'Linux Networking', 'Zero-LLVM'], explorerRating: '5.0', explorerViews: '14.8k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r11-cryptocore-secret-handling-semantics',
    title: 'NetC R11: CryptoCore Architecture, Linear Nonce Safety & Secret Data-Flow Semantics',
    type: 'Security Logs',
    categorySlug: 'security-logs',
    heroImg: 'from-violet-950 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-15T02:00:00Z',
    content: `## Abstract

R11 defines **CryptoCore**, NetC's cryptographic safety boundary built on four engineering pillars:
1. Enforcing **secret data-flow invariants inside NIR** prior to backend optimization passes.
2. Utilizing **linear ownership and nominal types** to make AEAD nonce reuse and key-confusion bugs compile-time errors.
3. Delegating production primitives over a hardened C11 FFI boundary to vetted libraries (**AWS-LC**, **\`rustls-ffi\`**, and **\`libsodium\`**, plus OpenSSL 3.5 LTS and HACL\*/libcrux profiles).
4. Running continuous **binary-level constant-time verification** (Welch's t-test / dudect) in CI while candidly documenting hardware limits (e.g., Apple Silicon GoFetch DMP prefetchers and speculative execution).

Standard application code accesses solely misuse-resistant high-level APIs: linear-nonce AEAD, TLS 1.3 with strict WebPKI + **\`X25519MLKEM768\` post-quantum hybrid key exchange**, Argon2id, and HKDF.`,
    advancedData: {
      methodology: `## Misuse-Resistant Cryptographic Typing & CI Leakage Testing

- Isolates secret buffers via NIR taint/secret attributes preventing accidental secret-dependent branches or formatting leaks.
- Prefers \`X25519MLKEM768\` hybrid post-quantum TLS 1.3 key exchange by default across all CryptoCore network sockets.`,
      conclusion: `## Findings

Combining linear nonce consumption at the type level with vetted AWS-LC/rustls-ffi/libsodium providers and automated binary constant-time CI prevents the highest-impact real-world cryptographic implementation failures.`,
      metrics: [
        { label: 'Default PQC TLS', value: 'X25519MLKEM768', trend: 'Hybrid KEM' },
        { label: 'Vetted Providers', value: 'AWS-LC / sodium', trend: '+ rustls-ffi' },
        { label: 'Specification Size', value: '31 Pages', trend: 'R11 Monograph' },
      ],
      figures: [{ title: 'CryptoCore NIR Secret-Flow & Linear Nonce Enforcement Boundary', url: IMG.crypto, hue: 'from-violet-700 to-slate-900' }],
      dataSources: [{ name: 'R11_NetC CryptoCore Security Architecture.pdf', type: 'Research Paper (31p)', size: '973 KB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-01', endDate: '2026-12-15', topics: ['CryptoCore', 'Post-Quantum TLS', 'X25519MLKEM768', 'Linear Nonces', 'AWS-LC'], explorerRating: '5.0', explorerViews: '13.9k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'netc-r12-verification-fuzzing-and-netpm',
    title: 'NetC R12: Compiler Verification, Integrated netc fuzz Engine & Supply-Chain-Hardened NetPM Architecture',
    type: 'Security Logs',
    categorySlug: 'security-logs',
    heroImg: 'from-emerald-950 via-slate-900 to-black',
    published: true,
    createdAt: '2026-12-15T01:00:00Z',
    content: `## Abstract

R12 specifies the end-to-end reliability, fuzzing, and package-management (**\`NetPM\` + \`netc.toml\` / \`netc.lock\`**) security architecture anchored to canonical NIR invariants—avoiding the post-hoc supply-chain retrofits plaguing npm, PyPI, C/C++, and Cargo ecosystems.

Grounded in empirical evidence from \`rustc\`, LLVM, Wasmtime/Cranelift, Go, Zig, AFL++, \`uv\`, TUF, and Sigstore, R12 defines:
1. **Multi-Layer Compiler Verification:** Golden snapshot tests, cross-backend differential fuzzing (\`.ncb\` VM vs native vs C11 oracle) with cascading syntax-guided reduction, and multi-sanitizer self-fuzzing.
2. **Built-in \`netc fuzz\`:** Collision-free NIR edge instrumentation, Protocol DSL structure-aware stateful fuzzing, out-of-process crash minimization, and a 4-layer Linux sandbox (Landlock, seccomp-BPF, cgroups v2, POSIX rlimits).
3. **Zero-Ambient-Authority \`NetPM\`:** Deterministic lockfiles, SLSA build provenance, Sigstore transparency roots, and CycloneDX/SPDX SBOM generation.`,
    advancedData: {
      methodology: `## Differential Oracle & Four-Layer Fuzzing Sandbox

- Continuously executes randomized NIR programs across both the \`.ncb\` VM and native backends to detect miscompilations immediately.
- Prohibits arbitrary build-time script execution inside third-party \`NetPM\` dependencies, sealing the #1 open-source supply-chain attack vector.`,
      conclusion: `## Findings

Making differential verification, structure-aware protocol fuzzing, and zero-ambient-authority package management native compiler subsystems establishes verifiable supply-chain integrity from day one.`,
      metrics: [
        { label: 'Fuzz Sandbox', value: '4-Layer Linux', trend: 'Landlock + cgroups' },
        { label: 'Supply Chain', value: 'SLSA + Sigstore', trend: 'Zero Build Auth' },
        { label: 'Specification Size', value: '46 Pages', trend: 'R12 Monograph' },
      ],
      figures: [{ title: 'NetC Cross-Backend Differential Fuzzing & NetPM Trust Architecture', url: IMG.security, hue: 'from-emerald-700 to-slate-900' }],
      dataSources: [{ name: 'R12_NetC Verification, Fuzzing, and NetPM.pdf', type: 'Research Paper (46p)', size: '2.33 MB', url: 'https://github.com/NimnaOfficial/netC-Lang' }],
      metadata: { writer: 'K.G.L. Sandanimne', contributors: [], startDate: '2026-12-02', endDate: '2026-12-15', topics: ['Compiler Verification', 'Differential Fuzzing', 'NetPM', 'SLSA', 'Sigstore', 'SBOM'], explorerRating: '5.0', explorerViews: '12.8k' },
      routing: { targetRecent: false, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  // =========================================================================
  // 27–29. FLAGSHIP SYSTEMS WHITEPAPERS FROM GITHUB REPOS
  // =========================================================================
  {
    slug: 'hyperii-v3-unified-post-quantum-communication-protocol',
    title: 'HyperII v3.0: An Identity-First, Post-Quantum 8-in-1 Zero-Copy Communication Architecture (IETF Draft-03)',
    type: 'Security Logs',
    categorySlug: 'security-logs',
    heroImg: 'from-violet-900 via-indigo-950 to-black',
    published: true,
    createdAt: '2026-12-14T12:00:00Z',
    content: `## Executive Architecture Whitepaper

Modern distributed software is fractured across **eight incompatible communication stacks**—REST, GraphQL, gRPC, WebSockets, Webhooks, SOAP, AI-agent MCP, and P2P RPC—each imposing redundant serialization overhead, fragmented IAM/auth policies, and classical TLS cryptography vulnerable to harvest-now-decrypt-later quantum adversaries.

**HyperII v3.0 (\`v3.0.0-FINAL\` / \`v3.0.0-core-locked\`)** collapses all eight paradigms into one canonical, identity-first, zero-copy wire substrate formalized in IETF Internet-Draft **\`draft-hyperii-core-protocol-03.txt\`** and verified with **TLA+ formal proofs**.

### Cryptographic & Memory-Safety Guarantees
- **Post-Quantum Hybrid Suite:** X-Wing (**\`ML-KEM-768\` + \`X25519\`**), \`ed25519-dalek\`, \`ChaCha20-Poly1305\`, \`AES-GCM\`, \`BLAKE3\`, \`Bech32\`, and \`Tree-KES\`.
- **Zero-Unsafe Core:** \`#![forbid(unsafe_code)]\` strictly enforced across all 9 core Rust crates, paired with \`hyperii-wasm\` and isolated \`hyperii-ffi\` C-ABI bindings spanning 9 languages.
- **Enterprise Provenance:** OpenSSF Best Practices, \`cargo-deny\` verified, **SLSA Level 3** attestation.`,
    advancedData: {
      methodology: `## 11-Crate Rust Workspace & Formal Verification

1. **8-in-1 Wire Unification:** Replaces HTTP/JSON + Protobuf + XML + SSE/WS silos with capability-bound, zero-copy framed multiplexed streams supporting request/response, graph queries, bidirectional streaming, webhook push, and AI tool calls over one protocol.
2. **Polyglot Zero-Copy FFI & WASM:** Exposes native idiomatic SDKs across Rust, TypeScript/WASM, C, C++, C#, Go, Java, Python, and Swift with interactive Tactical FUI Command Matrix Studio (\`/v3/studio\`) and \`hyperii bench-compare\` hardware benchmarks.`,
      conclusion: `## Architectural Impact

HyperII v3.0 demonstrates that unifying identity, post-quantum cryptography, zero-copy framing, and multi-paradigm messaging inside a memory-safe Rust core eliminates the operational complexity and security gaps of hybrid multi-protocol enterprise APIs.`,
      metrics: [
        { label: 'Paradigms Unified', value: '8-in-1', trend: 'Single Wire' },
        { label: 'PQC Hybrid Suite', value: 'ML-KEM-768+X25519', trend: 'X-Wing KEM' },
        { label: 'Unsafe Core Code', value: '0 Lines', trend: '#![forbid(unsafe)]' },
        { label: 'Standards Track', value: 'IETF Draft-03', trend: 'TLA+ Verified' },
      ],
      figures: [
        { title: 'HyperII v3.0 Master Protocol Stack & 11-Crate Architecture', url: 'https://i.postimg.cc/pXLx3cPZ/Gemini-Generated-Image-6b4nfw6b4nfw6b4n.jpg', hue: 'from-violet-700 to-slate-900' },
      ],
      dataSources: [
        { name: 'HyperII v3.0 Public Specification & Rust Core', type: 'GitHub Organization Repo', size: '2.1 MB Rust', url: 'https://github.com/hyperii-protocol/hyperii' },
        { name: 'HyperII v3.0 Interactive Documentation Portal', type: 'Live Docs', size: 'Cloudflare Pages', url: 'https://hyperii.pages.dev/' },
      ],
      metadata: {
        writer: 'K.G.L. Sandanimne',
        contributors: [],
        startDate: '2026-11-02',
        endDate: '2026-12-14',
        topics: ['HyperII', 'Post-Quantum Cryptography', 'ML-KEM-768', 'Rust', 'Zero-Copy RPC', 'TLA+'],
        explorerRating: '5.0',
        explorerViews: '29.5k',
      },
      routing: { targetRecent: true, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'agentgate-zero-trust-ai-agent-policy-gateway',
    title: 'AgentGate: Deterministic Zero-Trust Policy Execution Boundaries for Autonomous AI Agents',
    type: 'Security Logs',
    categorySlug: 'security-logs',
    heroImg: 'from-cyan-900 via-slate-950 to-black',
    published: true,
    createdAt: '2026-12-18T12:00:00Z',
    content: `## Executive Architecture Whitepaper

As autonomous LLM agents transition from text synthesis to executing privileged operational tools (querying production telemetry, inspecting incident logs, rotating or revoking live credentials), exposing internal endpoints directly to prompt-steered models creates critical prompt-injection and privilege-escalation surfaces.

**AgentGate** establishes a fail-closed, cryptographically verifiable **Policy Execution Boundary** engineered for **Choreo IAM (ThunderID) / Asgardeo** and **Choreo Cloud API Gateway**, deployed live at [agentgatex.vercel.app](https://agentgatex.vercel.app).`,
    advancedData: {
      methodology: `## 6-Point JWKS Verification & Risk-Tiered RBAC Model

1. **6-Point Cryptographic Token Gate:** Validates \`RS256\`/\`ES256\`/\`PS256\` JWKS signature, \`iss\`, \`aud\`, \`exp\`, \`nbf\`, and mandatory \`sub\`—failing closed (\`401\`/\`500\`) on any anomaly.
2. **Risk-Tiered Tool Governance:** Classifies every agent-callable tool (\`LOW\`, \`MEDIUM\`, \`HIGH\`) and deterministically blocks unauthorized LLM tool proposals with \`403 POLICY_DENIED\` regardless of prompt manipulation.
3. **Per-Subject Quotas & Forensic Isolation:** Sliding-window \`429 RATE_LIMITED\` enforcement per verified \`sub\` paired with \`X-Request-Id\` + \`hrtime\` forensic audit trails enforcing strict organization vs self visibility.`,
      conclusion: `## Architectural Verdict

Decoupling AI agent reasoning from deterministic cryptographic authorization, risk-tiered RBAC, and per-subject quotas allows enterprises to safely deploy autonomous operational agents under zero-trust governance.`,
      metrics: [
        { label: 'JWT Verification', value: '6-Point Fail-Closed', trend: 'OIDC + JWKS' },
        { label: 'Risk Catalog', value: 'LOW / MED / HIGH', trend: 'Deterministic' },
        { label: 'Quota Protection', value: '429 Sliding Window', trend: 'Per-Subject' },
        { label: 'Live HUD', value: 'agentgatex.vercel.app', trend: 'Online' },
      ],
      figures: [{ title: 'AgentGate Two-Layer Zero-Trust AI Tool Execution Boundary', url: IMG.security, hue: 'from-cyan-700 to-slate-900' }],
      dataSources: [
        { name: 'AgentGate Source & OpenAPI 3.0.3 Spec', type: 'GitHub Repository', size: '206 KB', url: 'https://github.com/NimnaOfficial/agentgate' },
        { name: 'AgentGate Tactical Command HUD', type: 'Live Production App', size: 'Vercel', url: 'https://agentgatex.vercel.app' },
      ],
      metadata: {
        writer: 'K.G.L. Sandanimne',
        contributors: [],
        startDate: '2026-12-17',
        endDate: '2026-12-18',
        topics: ['AI Agent Security', 'Zero-Trust', 'OIDC PKCE', 'JWKS', 'Choreo IAM', 'RBAC'],
        explorerRating: '5.0',
        explorerViews: '21.8k',
      },
      routing: { targetRecent: true, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },

  {
    slug: 'sinhala-asr-offline-int8-onnx-neural-speech-engine',
    title: 'Sinhala ASR & STTT Enterprise Suite: 6-Round Curriculum LoRA Training & 90.5 MB Air-Gapped INT8 ONNX Pipeline',
    type: 'AI Research',
    categorySlug: 'ai-research',
    heroImg: 'from-fuchsia-950 via-purple-950 to-black',
    published: true,
    createdAt: '2026-11-24T12:00:00Z',
    content: `## Abstract

Low-resource language speech recognition for broadcast television and film post-production requires strict air-gapped data privacy, deterministic sub-second latency, and Unicode-accurate Sinhala orthography—requirements unmet by cloud-dependent commercial ASR APIs.

The **Sinhala ASR & Translation Enterprise Suite (v1.0.0-gold)** achieves **100% offline, zero-cloud-dependency** Automatic Speech Recognition and Speech-to-Text Translation by fine-tuning a Whisper backbone with fused LoRA adapters across a **6-Round Deep Progressive Curriculum** (reducing cross-entropy loss by **91.9%** from **1.5096 down to 0.1225**) and compressing the converged model into a self-contained **90.5 MB Dynamic INT8 ONNX Opset 18** inference graph.`,
    advancedData: {
      methodology: `## Acoustic Engineering, 6-Round Curriculum & NLE Host Integration

1. **Signal Front-End:** Universal Media Loader (<2 ms header probing, 1.25x center downmix) -> Sharpened Live Mic VAD (F1/F2 formant clusters, 250 ms coda hangover) -> 2-Stage Acoustic Calibration Wizard (1/3-octave periodogram + F0 pitch HPF).
2. **6-Round Progressive Curriculum:** Sequentially trains across 8 acoustic regimes (Foundation, Conversational Slang, Urban Street Noise, Music Stems, Reverberation, Transients, Negative Silence, Diacritics) paired with Constrained Beam Search Unicode Sinhala syllable masking & 50k translation pairs.
3. **Creative Host Ecosystem:** Native C++20/Lua/C# integrations for DaVinci Resolve (OpenFX 1.4 + CMX 3600 EDL), Premiere/After Effects (AEGP + JSX), Final Cut Pro (FCPXML v1.9/1.10), Avid SubCap, OBS Studio (<500 ms audio filter), VST3 DAWs, and WinForms/WebView2 Subtitle Studio—validated by a 35/35 portable SSD diagnostic suite.`,
      conclusion: `## Findings

Progressive multi-regime curriculum LoRA training followed by Opset-18 INT8 quantization delivers studio-accurate Sinhala transcription and translation inside a 90.5 MB air-gapped footprint directly embedded inside professional broadcast NLE timelines.`,
      metrics: [
        { label: 'Converged Loss', value: '0.1225', trend: '-91.9% from 1.51' },
        { label: 'INT8 ONNX Size', value: '90.5 MB', trend: '100% Air-Gapped' },
        { label: 'Portable Audit', value: '35 / 35 Pass', trend: 'Verified' },
        { label: 'NLE Host Plugins', value: '6 Pro Suites', trend: 'C++20 / Lua / C#' },
      ],
      figures: [
        { title: '6-Round Progressive Curriculum Convergence & Air-Gapped ONNX Pipeline', url: IMG.audio, hue: 'from-fuchsia-700 to-slate-900' },
        { title: 'Broadcast NLE Host Integration Architecture (OpenFX / AEGP / FCPXML)', url: IMG.ai, hue: 'from-purple-700 to-slate-900' },
      ],
      dataSources: [
        { name: 'Sinhala-asr-plugin Master Release v1.0.0-gold', type: 'Enterprise Suite Repo', size: '21 MB', url: 'https://github.com/NimnaOfficial/Sinhala-asr-plugin' },
      ],
      metadata: {
        writer: 'K.G.L. Sandanimne',
        contributors: [],
        startDate: '2026-10-28',
        endDate: '2026-11-24',
        topics: ['Sinhala ASR', 'Whisper LoRA', 'INT8 ONNX', 'OpenFX C++20', 'Offline AI', 'Speech-to-Text'],
        explorerRating: '5.0',
        explorerViews: '24.7k',
      },
      routing: { targetRecent: true, targetUpcoming: false, targetPrototypes: false, targetExplorer: true },
    },
  },
];

// Enrichments to attach interactive HTML dashboards & local docs metadata onto the 8 existing research posts
export const EXISTING_POST_ENRICHMENTS: Record<
  string,
  { extraSources: { name: string; type: string; size: string; url: string }[] }
> = {
  'cognitive-architecture-authentication': {
    extraSources: [
      { name: 'Behavioral and Cognitive Psychology of Password Creation.md', type: 'Primary Monograph', size: '173 KB', url: 'https://csx-pedia.vercel.app/research' },
      { name: 'cognitive_architecture_of_authentication_dashboard.html', type: 'Interactive HTML Dashboard', size: '57 KB', url: 'https://csx-pedia.vercel.app/research' },
    ],
  },
  'high-throughput-processing-weighted-deduplication': {
    extraSources: [
      { name: 'High-Throughput Data Engineering Pipeline for Massive Text Corpora.md', type: 'Engineering Spec', size: '90 KB', url: 'https://csx-pedia.vercel.app/research' },
      { name: 'data_engineering_pipeline_ingestion_manual.html', type: 'Interactive Ingestion Manual', size: '47 KB', url: 'https://csx-pedia.vercel.app/research' },
    ],
  },
  'statistical-analysis-benchmark-password-corpora': {
    extraSources: [
      { name: 'Password Corpora Statistical Analysis.md', type: 'Statistical Monograph', size: '158 KB', url: 'https://csx-pedia.vercel.app/research' },
      { name: 'password_corpora_statistical_analysis_dashboard.html', type: 'Interactive Stats Dashboard', size: '52 KB', url: 'https://csx-pedia.vercel.app/research' },
    ],
  },
  'advanced-mechanics-password-nlp-tokenization': {
    extraSources: [
      { name: 'Password Corpus NLP and Data Engineering Analysis.md', type: 'NLP Analysis Spec', size: '69 KB', url: 'https://csx-pedia.vercel.app/research' },
      { name: 'password_corpus_analytics_console.html', type: 'Interactive Analytics Console', size: '66 KB', url: 'https://csx-pedia.vercel.app/research' },
    ],
  },
  'advanced-algorithmic-password-generation-models': {
    extraSources: [
      { name: 'Password Generation Models Analysis.md', type: 'AI Modeling Study', size: '105 KB', url: 'https://csx-pedia.vercel.app/research' },
      { name: 'password_generation_models_dashboard.html', type: 'Interactive Models Dashboard', size: '59 KB', url: 'https://csx-pedia.vercel.app/research' },
    ],
  },
  'password-specific-subword-tokenization-vs-nlp': {
    extraSources: [
      { name: 'Password-Specific Subword Tokenization vs. NLP.md', type: 'Comparative Study', size: '16 KB', url: 'https://csx-pedia.vercel.app/research' },
    ],
  },
  'pixmath-bidirectional-architecture-synthesis': {
    extraSources: [
      { name: 'PixMath Architecture Research .pdf', type: 'Architecture Paper', size: '337 KB', url: 'https://github.com/NimnaOfficial/PixMath' },
    ],
  },
  'vitalflow-ai-emergency-response-triage': {
    extraSources: [
      { name: 'VitalFlow AI System Research Plan.pdf', type: 'AI Research Plan', size: '410 KB', url: 'https://csx-pedia.vercel.app/research' },
    ],
  },
};

export const ALL_FAQS_DATA = [
  {
    query: 'How does HyperII v3.0 unify 8 API paradigms with post-quantum security?',
    response:
      'HyperII v3.0 (v3.0.0-FINAL) collapses REST, GraphQL, gRPC, WebSockets, Webhooks, SOAP, MCP, and P2P RPC into a single zero-copy wire substrate across 11 memory-safe Rust crates (#![forbid(unsafe_code)] in 9 core crates). Handshakes use X-Wing hybrid post-quantum cryptography (ML-KEM-768 + X25519), Ed25519, ChaCha20-Poly1305, and BLAKE3, formalized in IETF draft-hyperii-core-protocol-03.txt and TLA+ proofs.',
  },
  {
    query: 'How does AgentGate prevent prompt-injected AI agents from executing destructive tools?',
    response:
      'AgentGate enforces a deterministic, fail-closed Policy Execution Boundary. Every agent request undergoes 6-point OIDC/JWKS JWT verification (Choreo IAM / ThunderID), explicit LOW/MEDIUM/HIGH risk-tiered RBAC + OAuth2 scope checks (returning 403 POLICY_DENIED on unauthorized tool proposals), per-subject sliding-window 429 rate limits, and X-Request-Id forensic audit isolation.',
  },
  {
    query: 'What makes NetC different from C, C++, and Rust for networking and eBPF systems?',
    response:
      'Built from scratch in ISO C11 (3.8 MB compiler codebase, 12 formal R1–R12 specifications), NetC introduces NetC-MVS+L hybrid ownership (Mutable Value Semantics + non-escapable views + opt-in Linear Types) without Polonius lifetime complexity. Its two-tier NIR compiles one source into a 32-bit register .ncb VM, a zero-LLVM native x86-64/ARM64 backend, and a direct RFC 9669 Linux eBPF/XDP ELF backend with compile-time Protocol DSL anti-DoS proofs.',
  },
  {
    query: 'How does AquaIntel IoT v13.0 prevent dry-run pump burnouts and internet-outage lockouts?',
    response:
      'AquaIntel IoT v13.0 isolates an 8-state Safety FSM, YF-S201 Hall-effect flow dry-run detection (SAFE_LOCK), Dead-Head Guard interlocks, and 500ms valve sequencing on ESP32 FreeRTOS Core 1 while Core 0 handles telemetry. If cloud internet drops, the Kotlin Jetpack Compose SCADA app automatically fails over from Firebase Firestore to Local LAN OkHttp WebSockets at 18 ms latency.',
  },
  {
    query: 'How does the Sinhala ASR Enterprise Suite achieve 100% air-gapped broadcast accuracy?',
    response:
      'It fine-tunes a Whisper backbone with fused LoRA adapters across a 6-round progressive curriculum (reducing loss by 91.9% from 1.5096 to 0.1225), quantized into a self-contained 90.5 MB INT8 ONNX Opset 18 graph with Unicode Sinhala syllable masking. Native C++20/Lua/C# plugins integrate directly with DaVinci Resolve, Premiere/After Effects, Final Cut Pro, Avid, and OBS Studio with zero cloud calls.',
  },
  {
    query: 'Why does the Lumina Ubuntu Wayland Display Suite require zero root privileges?',
    response:
      'Lumina operates entirely through Mutter’s compositor-owned D-Bus control plane (org.gnome.Mutter.DisplayConfig), non-destructive colord ICC vcgt LUTs, on-demand Cogl.Snippet GLSL shaders, and priority-60 active-seat udev TAG+="uaccess" rules for /dev/i2c-* DDC/CI access—running its single-threaded Rust daemon (<15 MB RSS) confined inside Linux Landlock LSM with zero root daemons.',
  },
  {
    query: 'How does PixMath Studio convert images back into closed-form mathematical equations?',
    response:
      'PixMath Studio runs an asynchronous RabbitMQ + Redis microservice pipeline where PyTorch workers fit Implicit Neural Representations (SIREN / KAN neural fields) to target raster images and distill them into compact symbolic expressions via PySR evolutionary genetic programming protected by an AST DoS sandbox.',
  },
  {
    query: 'How does CSx-PEDIA deliver emails reliably from Render without SMTP port blocks?',
    response:
      'Because cloud providers like Render block outbound SMTP ports (25/465/587), CSx-PEDIA eliminated nodemailer completely in favor of a pure Port-443 HTTPS Multi-Engine Dispatcher prioritizing a Google Apps Script Webhook Relay, Brevo REST API, and Resend HTTPS API alongside <20 ms Discord webhook telemetry.',
  },
];

export const SHOWCASE_UPDATES = [
  {
    title: 'TechFix Edge Repair System — Live Demo',
    videoUrl: 'https://streamable.com/x1kgdd',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000',
    description:
      'Live walkthrough of TechFix Android multi-role repair orchestration powered by Cloudflare Workers, D1 SQLite, and Haversine geospatial branch auto-routing.',
  },
  {
    title: 'HyperII v3.0 — Post-Quantum 8-in-1 Protocol Architecture',
    videoUrl: 'https://hyperii.pages.dev/',
    thumbnailUrl: 'https://i.postimg.cc/pXLx3cPZ/Gemini-Generated-Image-6b4nfw6b4nfw6b4n.jpg',
    description:
      'Interactive specification and Tactical FUI Command Matrix for HyperII v3.0 (ML-KEM-768 + X25519 X-Wing, 11 Rust crates, zero-copy multi-paradigm substrate).',
  },
  {
    title: 'AgentGate — Zero-Trust AI Agent Tactical HUD',
    videoUrl: 'https://agentgatex.vercel.app',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000',
    description:
      'Live zero-trust AI agent governance console demonstrating 6-point Choreo IAM OIDC/JWKS verification, risk-tiered RBAC, and forensic audit isolation.',
  },
  {
    title: 'GhostPort OS v1.5 — Zero-Copy Kernel Telemetry',
    videoUrl: 'https://github.com/NimnaOfficial/GhostPort/releases/tag/v1.5.0',
    thumbnailUrl: 'https://i.postimg.cc/P5xmX4mn/2im.png',
    description:
      'Cross-platform C++20 daemon showcasing zero-copy TCP port reaping, OS kernel process stasis (Windows/Linux/macOS), and Docker container control.',
  },
  {
    title: 'AnyGPA v2.0 — Gemini 1.5 Flash OCR & Wasmer Edge SaaS',
    videoUrl: 'https://anygpa.wasmer.app',
    thumbnailUrl: 'https://i.postimg.cc/PJhcVSzR/anygpa.png',
    description:
      'Live WebAssembly edge academic platform demonstrating automated AI transcript extraction with 5-key failover and jsPDF verified transcript generation.',
  },
  {
    title: 'AquaIntel IoT v13.0 — Dual-Core ESP32 SCADA Dashboard',
    videoUrl: 'https://github.com/NimnaOfficial/Smart-WaterTank',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000',
    description:
      'Industrial headless dual-core FreeRTOS smart water tank SCADA system with 8-state Safety FSM and 18 ms Local LAN WebSocket failover.',
  },
];
