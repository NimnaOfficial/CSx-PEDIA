export interface ReleaseSeedItem {
  matchNames: string[];
  projectName: string;
  version: string;
  releaseNotes: string;
  downloadUrl?: string | null;
  heroImg: string;
  published: boolean;
  publishedAt: string;
  advancedData: {
    architecture: string;
    executiveSummary: string;
    addedFeatures: string;
    changedUpdates: string;
    fixedBugs: string;
    breakingChanges: string;
    migrationLog: string;
    codeSnippet: string;
    codeTrace: { path: string; type: 'ADDED' | 'CHANGED' | 'FIXED' }[];
    versionTrack: { version: string; date: string; notes: string }[];
    techStack: string[];
    features: { title: string; desc: string; icon: string }[];
    stats: { label: string; value: string }[];
    timeline: { date: string; event: string; desc: string }[];
    githubUrl: string;
    liveUrl: string;
    videoUrl?: string;
    leadDev: string;
    license: string;
    explorerRating: string;
    explorerViews: string;
    routing: {
      targetExplorer: boolean;
      targetVault: boolean;
      targetUpcoming: boolean;
      targetPrototypes: boolean;
    };
  };
}

export const ALL_RELEASES_DATA: ReleaseSeedItem[] = [
  // =========================================================================
  // 1. AGENTGATE — ZERO-TRUST AI AGENT GATEWAY (NEW — DEC 2026)
  // =========================================================================
  {
    matchNames: ['AgentGate', 'AgentGate — Zero-Trust AI Agent Gateway'],
    projectName: 'AgentGate — Zero-Trust AI Agent Gateway',
    version: '1.0.0',
    releaseNotes:
      'Enterprise policy-gated AI agent tool & identity gateway enforcing zero-trust Choreo IAM (OIDC PKCE + RS256 JWKS) 6-point verification, deterministic risk-tiered RBAC + OAuth2 scope governance, per-subject sliding-window 429 quotas, and forensic audit isolation.',
    downloadUrl: 'https://github.com/NimnaOfficial/agentgate/archive/refs/heads/main.zip',
    heroImg: 'from-cyan-600/30 via-slate-900 to-black',
    published: true,
    publishedAt: '2026-12-18',
    advancedData: {
      executiveSummary:
        'Autonomous AI agents are shifting from text generation to privileged operational execution. AgentGate enforces a deterministic, fail-closed Policy Execution Boundary between LLM intent and production APIs with 6-point OIDC/JWKS verification, risk-tiered RBAC (LOW/MEDIUM/HIGH), sliding-window per-subject 429 rate limits, and a real-time React 19 Tactical Command HUD.',
      architecture:
        'Two-layer cloud-native gateway combining Choreo Cloud API Gateway with a strict TypeScript Node.js 20 enforcement service (non-root UID 10001 Docker container) and OpenAPI 3.0.3 contract. Every tool invocation passes through 6-point RS256/ES256/PS256 JWKS verification, risk-tier RBAC evaluation, per-sub sliding-window quota checks, and hrtime-instrumented forensic audit logging.',
      addedFeatures:
        '\n- 6-point fail-closed OIDC/JWKS JWT verification (Choreo IAM / ThunderID & Asgardeo).\n- Deterministic risk-tiered tool catalog (LOW, MEDIUM, HIGH) blocking prompt-injected destructive calls with 403 POLICY_DENIED.\n- Per-subject sliding-window rate limiter emitting X-RateLimit-* & Retry-After 429 headers.\n- Scoped forensic audit isolation (organization-wide for admins, strict self-sub for standard callers).\n- Real-time React 19 Tactical Command HUD deployed live at agentgatex.vercel.app.',
      changedUpdates:
        '\n- Hardened container runtime to non-root UID 10001 with automated GitHub Actions CI verification.\n- Enforced X-Request-Id end-to-end correlation across gateway, policy engine, and HUD.',
      fixedBugs:
        '\n- Eliminated fail-open fallback paths when JWKS endpoints or token claims are malformed.',
      breakingChanges:
        '\n- Unsigned or unverified bearer tokens are strictly rejected with deterministic 401/500 responses.',
      migrationLog:
        'Configure OIDC issuer, JWKS URI, audience, and Choreo gateway URL in environment variables, then deploy backend container and Vercel HUD.',
      codeSnippet: `// AgentGate 6-Point Fail-Closed Policy Boundary
export async function enforceAgentPolicy(req: VerifiedRequest, tool: ToolDef) {
  const claims = await verifyJwks6Point(req.bearerToken); // RS256/ES256/PS256 + iss + aud + exp + nbf + sub
  assertQuotaWithinWindow(claims.sub);                    // 429 RATE_LIMITED + Retry-After
  if (!hasTierClearance(claims, tool.riskTier, tool.requiredScope)) {
    auditForensic(req.requestId, claims.sub, tool.id, 403, 'POLICY_DENIED');
    throw new PolicyDeniedError(tool.riskTier);
  }
  return executeGovernedTool(tool, req.payload, req.requestId);
}`,
      codeTrace: [
        { path: 'backend/src/security/jwksVerifier.ts', type: 'ADDED' },
        { path: 'backend/src/policy/rbacEngine.ts', type: 'ADDED' },
        { path: 'backend/openapi.yaml', type: 'ADDED' },
        { path: 'frontend/src/components/TacticalHUD.tsx', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v1.0.0', date: '2026-12-18', notes: 'Full production launch with Choreo IAM OIDC PKCE, 6-point JWKS, OpenAPI 3.0.3, and Vercel Tactical HUD.' },
      ],
      techStack: ['TypeScript', 'Node.js 20', 'React 19', 'Choreo IAM', 'OIDC PKCE', 'RS256 JWKS', 'OpenAPI 3.0.3', 'Docker'],
      features: [
        { title: '6-Point JWKS Zero-Trust Gate', desc: 'Cryptographically validates signature, issuer, audience, exp/nbf, and mandatory sub before any tool call.', icon: 'Shield' },
        { title: 'Risk-Tiered RBAC Engine', desc: 'Deterministic LOW/MEDIUM/HIGH risk catalog neutralizing prompt-injected privilege escalation.', icon: 'Lock' },
        { title: 'Forensic Audit Isolation', desc: 'Sub-millisecond hrtime audit trails correlated by X-Request-Id with strict org vs self isolation.', icon: 'Activity' },
      ],
      stats: [
        { label: 'JWT Checks', value: '6-Point' },
        { label: 'Risk Tiers', value: '3 Levels' },
        { label: 'OpenAPI Spec', value: 'v3.0.3' },
        { label: 'Container UID', value: '10001' },
      ],
      timeline: [
        { date: '2026-12-17', event: 'Core Gateway & Policy Engine', desc: 'Engineered 6-point JWKS verification, RBAC matrix, and sliding-window 429 quotas.' },
        { date: '2026-12-18', event: 'Live Production Deployment', desc: 'Deployed Tactical Command HUD to agentgatex.vercel.app with full CI pipeline.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/agentgate',
      liveUrl: 'https://agentgatex.vercel.app',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '5.0',
      explorerViews: '22.4k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  // =========================================================================
  // 2. HYPERII v3.0 — POST-QUANTUM 8-IN-1 PROTOCOL (NEW — DEC 2026)
  // =========================================================================
  {
    matchNames: ['HyperII', 'HyperII v3.0', 'HyperII v3.0 — Unified Post-Quantum Communication Protocol'],
    projectName: 'HyperII v3.0 — Unified Post-Quantum Protocol',
    version: '3.0.0-FINAL',
    releaseNotes:
      'Unified identity-first, post-quantum hybrid (ML-KEM-768 + X25519 X-Wing), zero-copy communication architecture collapsing 8 fragmented API paradigms (REST, GraphQL, gRPC, WebSockets, Webhooks, SOAP, MCP, RPC) into a single wire substrate.',
    downloadUrl: 'https://github.com/hyperii-protocol/hyperii/archive/refs/heads/main.zip',
    heroImg: 'from-violet-700/40 via-indigo-950 to-black',
    published: true,
    publishedAt: '2026-12-14',
    advancedData: {
      executiveSummary:
        'HyperII v3.0 (v3.0.0-FINAL / v3.0.0-core-locked) is a language-neutral, identity-first, zero-copy communication protocol and 11-crate Rust architecture engineered to replace fragmented REST, GraphQL, gRPC, WebSocket, Webhook, SOAP, and AI-agent MCP stacks with one cryptographically verified, post-quantum secure wire substrate.',
      architecture:
        'Structured across 11 modular Rust crates with #![forbid(unsafe_code)] across 9 core crates, WASM browser bindings (hyperii-wasm), and an isolated C-ABI FFI layer (hyperii-ffi) powering polyglot SDKs across C, C++, C#, Go, Java, Python, Swift, and TypeScript. Cryptographic layer pairs ML-KEM-768 + X25519 (X-Wing), ed25519-dalek, ChaCha20-Poly1305, AES-GCM, BLAKE3, Bech32, and Tree-KES. Formalized in IETF Internet-Draft draft-hyperii-core-protocol-03.txt and TLA+ invariants.',
      addedFeatures:
        '\n- 8-in-1 API paradigm unification (REST, GraphQL, gRPC, WebSockets, Webhooks, SOAP, MCP, P2P RPC).\n- Post-Quantum hybrid key exchange (X-Wing: ML-KEM-768 + X25519) with BLAKE3 and Tree-KES.\n- Zero-copy wire framing with polyglot SDKs across 9 languages + WebAssembly.\n- Tactical FUI Command Matrix Studio (/v3/studio) and live documentation portal at hyperii.pages.dev.\n- SLSA Level 3 provenance attestation and cargo-deny supply-chain verification.',
      changedUpdates:
        '\n- Finalized canonical core wire lock (v3.0.0-core-locked) and IETF Internet-Draft revision 03.\n- Added TLA+ formal safety & liveness specifications alongside hyperii bench-compare micro-benchmarks.',
      fixedBugs:
        '\n- Enforced #![forbid(unsafe_code)] across all 9 core protocol crates eliminating memory-safety hazards.',
      breakingChanges:
        '\n- Replaces legacy multi-stack hybrid gateways with capability-bound identity-first HyperII frames.',
      migrationLog:
        'Integrate hyperii-core Rust crate or target-language FFI/WASM SDK and configure Bech32 node identity keys.',
      codeSnippet: `// HyperII v3.0 — Zero-Copy Post-Quantum Frame Handshake (Rust)
#![forbid(unsafe_code)]
use hyperii_core::{Identity, XWingKem, Frame, CapabilityToken};

pub async fn establish_pqc_channel(local: &Identity, cap: CapabilityToken) -> Result<Frame> {
    let (ciphertext, shared_secret) = XWingKem::encapsulate_mlkem768_x25519(&local.peer_pub)?;
    let session_key = blake3::derive_key("hyperii.v3.xwing.aead", shared_secret.as_bytes());
    Frame::seal_zero_copy(&session_key, cap, ciphertext)
}`,
      codeTrace: [
        { path: 'crates/hyperii-core/src/pqc/xwing.rs', type: 'ADDED' },
        { path: 'specs/ietf-drafts/draft-hyperii-core-protocol-03.txt', type: 'ADDED' },
        { path: 'crates/hyperii-wasm/src/lib.rs', type: 'ADDED' },
        { path: 'crates/hyperii-ffi/src/c_abi.rs', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v3.0.0-FINAL', date: '2026-12-14', notes: 'Core-locked canonical release, 11 Rust crates, IETF draft-03, TLA+ proofs, and hyperii.pages.dev live docs.' },
      ],
      techStack: ['Rust', 'ML-KEM-768', 'X25519', 'WebAssembly', 'TypeScript', 'TLA+', 'C/C++/Go/Python FFI', 'BLAKE3'],
      features: [
        { title: '8-in-1 Protocol Unification', desc: 'Single wire substrate replacing REST, GraphQL, gRPC, WebSockets, Webhooks, SOAP, and MCP.', icon: 'Layers' },
        { title: 'Post-Quantum Hybrid Crypto', desc: 'X-Wing (ML-KEM-768 + X25519), Ed25519, ChaCha20-Poly1305, BLAKE3, and Tree-KES.', icon: 'Shield' },
        { title: 'Zero-Unsafe Rust Core', desc: '11-crate architecture with #![forbid(unsafe_code)] across 9 core crates & SLSA L3 provenance.', icon: 'Cpu' },
      ],
      stats: [
        { label: 'Paradigms Unified', value: '8-in-1' },
        { label: 'Rust Crates', value: '11 Modules' },
        { label: 'Polyglot SDKs', value: '9 Languages' },
        { label: 'Safety Level', value: 'SLSA L3' },
      ],
      timeline: [
        { date: '2026-11-02', event: 'HyperII Core Genesis', desc: 'Initiated Rust zero-copy wire protocol and post-quantum handshake design.' },
        { date: '2026-12-02', event: 'Core-Locked v3.0.0-FINAL', desc: 'Completed 11-crate workspace, TLA+ proofs, and IETF draft-03.' },
        { date: '2026-12-14', event: 'Public Spec & Docs Launch', desc: 'Published hyperii-protocol/hyperii and interactive documentation at hyperii.pages.dev.' },
      ],
      githubUrl: 'https://github.com/hyperii-protocol/hyperii',
      liveUrl: 'https://hyperii.pages.dev/',
      leadDev: 'K.G.L. Sandanimne',
      license: 'Apache-2.0 / MIT',
      explorerRating: '5.0',
      explorerViews: '31.8k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  // =========================================================================
  // 3. NETC PROGRAMMING LANGUAGE & NAC COMPILER (NEW — DEC 2026)
  // =========================================================================
  {
    matchNames: ['NetC', 'NetC Programming Language', 'NetC Programming Language & NAC Compiler Suite'],
    projectName: 'NetC Programming Language & NAC Compiler',
    version: '0.4.0-DEV',
    releaseNotes:
      'Independent networking-native, cybersecurity-oriented systems programming language built from scratch in ISO C11 (~3.8 MB codebase) featuring NetC-MVS+L ownership, dual .ncb register VM & zero-LLVM native/eBPF-XDP backends, declarative Protocol DSL, and Landlock capability confinement.',
    downloadUrl: null,
    heroImg: 'from-rose-700/35 via-slate-900 to-black',
    published: true,
    publishedAt: '2026-12-17',
    advancedData: {
      executiveSummary:
        'NetC is an independent, networking-native systems programming language engineered from scratch in ISO C11 (3.8 MB compiler & runtime codebase) backed by 12 foundational architecture specifications (R1–R12). It unifies compile-time memory safety (NetC-MVS+L), zero-copy packet wire DSLs, capability sandboxing, and multi-profile compilation from Linux userspace to eBPF/XDP and bare-metal freestanding targets without GC.',
      architecture:
        'Data-oriented libnac C11 compiler utilizing lifetime-partitioned virtual-memory arenas, Swiss Table string interner (rapidhash), 4 GiB virtual SourceMap, resilient LL(1)+Pratt parser emitting 13 B/node SoA ASTs, two-tier NIR (NIR-H place CFG -> NIR-L UB-free SSA), a 32-bit register-based .ncb bytecode VM with O(n) single-pass verifier, a zero-LLVM native x86-64/ARM64 backend (Wimmer-Franz linear scan), and a direct NIR-to-eBPF RFC 9669 ELF generator.',
      addedFeatures:
        '\n- NetC-MVS+L hybrid ownership (Mutable Value Semantics + non-escapable views + opt-in Linear Types).\n- Data-oriented ISO C11 frontend (libnac) powering both nac CLI and netc-lsp daemon.\n- Two-tier NIR intermediate representation enforcing provenance-carrying non-integral pointers.\n- Hardened CMake build presets with ASan, UBSan, PIE, Full RELRO, Non-Executable Stack, and Intel CET.\n- Declarative Protocol DSL, AsyncCore (io_uring/AF_XDP), CryptoCore, and NetPM architecture specs.',
      changedUpdates:
        '\n- Completed full 12-paper architectural specification suite (R1 through R12, 455+ pages total).\n- Integrated GCC -fanalyzer static analysis and pre-commit compliance audit pipelines.',
      fixedBugs:
        '\n- Eliminated pointer-linked AST fragmentation via 32-bit index handles and manual ASan arena poisoning.',
      breakingChanges:
        '\n- Active private R&D toolchain; syntax and NIR-L opcodes evolve continuously toward v1.0.',
      migrationLog:
        'Build with CMake Clang sanitizer preset (ASan + UBSan) or Release Hardened preset on Linux/macOS/WSL2.',
      codeSnippet: `// NetC Compiler Pipeline (libnac — ISO C11)
// NetC Source (*.netc) -> Swiss Table Interner -> 13 B/node SoA AST
// -> NIR-H (NetC-MVS+L Ownership & Capability Check)
// -> NIR-L (UB-Free Block-Parameter SSA, Provenance Pointers)
// -> Dual Targets: [.ncb 32-bit Register VM] | [Native x86-64/ARM64] | [Linux eBPF/XDP ELF]`,
      codeTrace: [
        { path: 'src/frontend/libnac_parser.c', type: 'ADDED' },
        { path: 'src/nir/nir_lower_ssa.c', type: 'ADDED' },
        { path: 'cmake/Hardening.cmake', type: 'ADDED' },
        { path: 'cmake/Sanitizers.cmake', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v0.4.0-DEV', date: '2026-12-17', notes: '3.8 MB ISO C11 compiler & toolchain implementation synced with 12 architecture specifications (R1–R12).' },
      ],
      techStack: ['ISO C11', 'CMake', 'eBPF / XDP', 'SSA IR (NIR)', 'Register VM', 'io_uring', 'Landlock LSM', 'Python', 'Shell'],
      features: [
        { title: 'NetC-MVS+L Ownership', desc: 'Mutable Value Semantics + non-escapable views + opt-in Linear Types without NLL lifetime cliffs.', icon: 'Cpu' },
        { title: 'Direct eBPF/XDP Backend', desc: 'Compiles NIR directly to RFC 9669 EM_BPF ELF targeting 24–38 Mpps XDP datapaths without LLVM.', icon: 'Zap' },
        { title: 'Zero-Copy Protocol DSL', desc: 'Native packet parsers with liquid refinement anti-DoS termination proofs and typestate FSMs.', icon: 'Shield' },
      ],
      stats: [
        { label: 'C11 Codebase', value: '3.8 MB' },
        { label: 'AST Footprint', value: '13 B/node' },
        { label: 'Research Papers', value: 'R1–R12' },
        { label: 'XDP Target', value: '24–38 Mpps' },
      ],
      timeline: [
        { date: '2026-11-21', event: 'Language & Compiler Genesis', desc: 'Bootstrapped ISO C11 compiler architecture and 12 formal R1–R12 research specifications.' },
        { date: '2026-12-17', event: 'Production Frontend & NIR Milestone', desc: 'Scaled C11 implementation to 3.8 MB with ASan/UBSan and Full RELRO/CET hardening.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/netC-Lang',
      liveUrl: 'https://csx-pedia.vercel.app/research',
      leadDev: 'K.G.L. Sandanimne',
      license: 'Apache-2.0 / MIT',
      explorerRating: '5.0',
      explorerViews: '27.6k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: true, targetPrototypes: true },
    },
  },

  // =========================================================================
  // 4. AQUAINTEL IoT v13.0 — SMART WATER TANK SCADA (NEW — DEC 2026)
  // =========================================================================
  {
    matchNames: ['AquaIntel IoT v13.0', 'AquaIntel IoT v13.0 — Dual-Core Smart Water SCADA', 'Smart-WaterTank'],
    projectName: 'AquaIntel IoT v13.0 — Dual-Core Smart Water SCADA',
    version: '13.0.0',
    releaseNotes:
      'Industrial-grade, edge-first Dual-Core FreeRTOS ESP32 headless Smart Water Tank SCADA & Kotlin Jetpack Compose Android control suite with 8-state Safety FSM, dry-run SAFE_LOCK protection, Star GND electrical isolation, and 18 ms Cloud-to-Local LAN WebSocket failover.',
    downloadUrl: 'https://github.com/NimnaOfficial/Smart-WaterTank/archive/refs/heads/main.zip',
    heroImg: 'from-sky-600/35 via-blue-950 to-black',
    published: true,
    publishedAt: '2026-12-16',
    advancedData: {
      executiveSummary:
        'AquaIntel IoT v13.0 (NIBM HNDSE26.1F IoT Engineering Capstone) evolves domestic and light-industrial water automation from a fragile prototype (v12.0) into a resilient, dual-core FreeRTOS ESP32 headless SCADA platform paired with a Kotlin 2.2 / Jetpack Compose Material 3 Android SCADA client achieving a 100% pass rate across 20 electrical, firmware, network, and fault-injection tests.',
      architecture:
        'Four-layer cyber-physical architecture: (1) Star-GND electrically isolated 12V hydraulic power stage with 1N4007 flyback protection, AJ-SR04M ultrasonic transducer, and YF-S201 Hall-effect flow turbine; (2) ESP32 Dual-Core FreeRTOS firmware separating Core 1 deterministic 8-state Safety FSM & 500ms valve sequencing from Core 0 Wi-Fi/Firestore/WebSocket telemetry; (3) Firebase Cloud Firestore + Room DB v2.7 offline cache; (4) Dual-transport OkHttp WebSocket client auto-failing over to Local LAN in 18 ms during internet outages.',
      addedFeatures:
        '\n- Dual-Core FreeRTOS isolation with 8-state Safety FSM and non-blocking 500ms valve lead-in/spin-down sequencing.\n- Dry-run fault detection triggering SAFE_LOCK shutdown and Dead-Head Guard interlock rejecting unsafe manual overrides.\n- Dual-transport Cloud Firestore to Local LAN WebSocket auto-failover (18 ms LAN latency).\n- Live two-point ultrasonic calibration with deferred ESP32 NVS flash persistence & schema version migration.\n- Native Kotlin 2.2 + Jetpack Compose Material 3 Android SCADA dashboard with 19 automated JVM/Robolectric tests.',
      changedUpdates:
        '\n- Upgraded from local robotic prototype (v12.0) to headless industrial enclosure with LM2596 buck converter & Star GND hub.\n- Added zero brownout detector triggers under inductive 12V pump switching shock.',
      fixedBugs:
        '\n- Eliminated ultrasonic condensation and surface ripple false readings via digital median/EMA filtering.\n- Prevented NVS flash wear-out during rapid calibration slider adjustments via deferred write commits.',
      breakingChanges:
        '\n- Requires v13.0 Pure Headless ESP32 GPIO Pinout Matrix and schema-migrated NVS flash namespace.',
      migrationLog:
        'Flash ESP32 firmware via Arduino/PlatformIO, configure Wi-Fi & Firebase credentials, calibrate empty/full levels in Android SCADA app.',
      codeSnippet: `// AquaIntel IoT v13.0 — Core 1 Safety FSM & Dead-Head Guard (ESP32 FreeRTOS)
void executeSafetyFSM(TelemetrySnapshot& snap) {
  if (snap.emergencyStop) { enterSafeLock(FAULT_ESTOP); return; }
  if (pumpActive && snap.flowLpm < DRY_RUN_MIN_LPM && elapsedMs > DRY_RUN_GRACE_MS) {
    enterSafeLock(FAULT_DRY_RUN); // Prevents catastrophic motor burnout
  }
  if (cmd.manualPumpOn && !inletValveOpen) {
    rejectCommand("DEAD_HEAD_INTERLOCK_ACTIVE"); // Protects plumbing from pressure spike
  }
}`,
      codeTrace: [
        { path: 'firmware/AquaIntel_v13_DualCore.ino', type: 'ADDED' },
        { path: 'android/app/src/main/java/com/aquaintel/scada/ScadaViewModel.kt', type: 'ADDED' },
        { path: 'android/app/src/main/java/com/aquaintel/network/DualTransportManager.kt', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v13.0.0', date: '2026-12-16', notes: 'Production dual-core FreeRTOS headless SCADA + Kotlin Compose app + 70-page NIBM capstone report.' },
        { version: 'v12.0.0', date: '2026-10-28', notes: 'AutomatedWaterTank C++ robotic hardware baseline.' },
      ],
      techStack: ['Kotlin 2.2', 'Jetpack Compose', 'ESP32 FreeRTOS', 'C++', 'Firebase Firestore', 'OkHttp WebSockets', 'Room DB 2.7'],
      features: [
        { title: 'Dual-Core FreeRTOS Safety FSM', desc: 'Isolates hard real-time 8-state pump/valve safety logic on Core 1 from network I/O on Core 0.', icon: 'Cpu' },
        { title: '18 ms LAN WebSocket Failover', desc: 'Continues full real-time SCADA control seamlessly even when ISP internet drops completely.', icon: 'Wifi' },
        { title: 'Dry-Run & Dead-Head Interlocks', desc: 'Automatic SAFE_LOCK shutdown and 500ms valve lead-in/spin-down preventing motor burnout.', icon: 'Shield' },
      ],
      stats: [
        { label: 'Test Pass Rate', value: '20 / 20 (100%)' },
        { label: 'LAN Latency', value: '18 ms' },
        { label: 'Safety FSM', value: '8 States' },
        { label: 'Report Depth', value: '70 Pages' },
      ],
      timeline: [
        { date: '2026-07-24', event: 'Smart-WaterTank Architecture Kickoff', desc: 'Started Kotlin Android SCADA client and Firebase Firestore telemetry schema.' },
        { date: '2026-12-16', event: 'v13.0.0 Production & Capstone Defense', desc: 'Completed 20-case fault-injection verification and 70-page NIBM HNDSE26.1F final report.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/Smart-WaterTank',
      liveUrl: 'https://github.com/NimnaOfficial/Smart-WaterTank',
      leadDev: 'K.G.L. Sandanimne',
      license: 'Apache-2.0',
      explorerRating: '5.0',
      explorerViews: '19.7k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  // =========================================================================
  // 5. SINHALA ASR & TRANSLATION ENTERPRISE SUITE (NEW — NOV 2026)
  // =========================================================================
  {
    matchNames: ['Sinhala ASR', 'Sinhala ASR & Translation Enterprise Suite', 'Sinhala-asr-plugin'],
    projectName: 'Sinhala ASR & Translation Enterprise Suite',
    version: '1.0.0-gold',
    releaseNotes:
      '100% offline, air-gapped Sinhala Automatic Speech Recognition (ASR) and Speech-to-Text Translation (STTT) production ecosystem featuring a 90.5 MB INT8 ONNX model (loss 0.1225 after 6-round curriculum LoRA training) and native C++20/Lua/C# plugins for DaVinci Resolve, Premiere/After Effects, Final Cut Pro, Avid, and OBS Studio.',
    downloadUrl: null,
    heroImg: 'from-fuchsia-700/35 via-purple-950 to-black',
    published: true,
    publishedAt: '2026-11-24',
    advancedData: {
      executiveSummary:
        'A 100% offline, zero-cloud-dependency Sinhala Automatic Speech Recognition (ASR) and Speech-to-Text Translation (STTT) production suite built for broadcast television networks, film post-production, and creators. Converged across 6 progressive curriculum LoRA rounds (loss 1.5096 -> 0.1225, -91.9%) and quantized into a 90.5 MB INT8 ONNX Opset 18 graph.',
      architecture:
        'Multi-language offline inference pipeline: Universal Media Loader (<2ms header probing, 1.25x center downmix) -> Sharpened Live Mic VAD (F1/F2 formant clusters, 250ms coda hangover) -> 2-Stage Acoustic Calibration Wizard (1/3-octave periodogram, F0 pitch HPF) -> Whisper + Fused LoRA INT8 ONNX engine -> Constrained Beam Search Decoder with Unicode Sinhala syllable masking & 50k translation pairs -> Native C++20/Lua/C# host plugins.',
      addedFeatures:
        '\n- 6-Round Deep Progressive Curriculum Training reducing cross-entropy loss by 91.9% (1.5096 -> 0.1225).\n- Consolidated 90.5 MB Dynamic INT8 Quantized ONNX Opset 18 inference engine (100% air-gapped).\n- Native plugins for DaVinci Resolve (OpenFX 1.4 + CMX 3600 EDL), Adobe Premiere/AE (AEGP + JSX Kinetic Typer), Final Cut Pro (FCPXML v1.9/1.10), Avid SubCap, OBS Studio (<500ms audio filter), and VST3 DAWs.\n- Native C# WinForms + WebView2 Subtitle Studio GUI & Linux AppImage.\n- 35/35 Portable SSD Master Diagnostic Audit verification.',
      changedUpdates:
        '\n- Sharpened Live Microphone VAD speech boundary detection with 2-Stage Acoustic Calibration Wizard.\n- Added Sinhala Unicode syllable masking inside constrained beam search decoding.',
      fixedBugs:
        '\n- Resolved Sinhala vowel-sign (pilla) rendering drift across NLE timeline interchange exports.',
      breakingChanges:
        '\n- Proprietary view-only enterprise distribution requiring offline cryptographic license activation.',
      migrationLog:
        'Deploy portable SSD bundle, run master_portable_ssd_checkup.py (35/35 pass), and attach host NLE plugin.',
      codeSnippet: `# Sinhala ASR v1.0.0-gold — Offline INT8 ONNX Inference Pipeline
session = ort.InferenceSession("models/onnx/decoder_int8.onnx", providers=["CPUExecutionProvider"])
audio = universal_media_loader(path, center_boost=1.25)
segments = sharpened_vad_detect(audio, formant_f1_f2=True, coda_hangover_ms=250)
subtitles = constrained_sinhala_beam_decode(session, segments, unicode_syllable_mask=True)`,
      codeTrace: [
        { path: 'models/onnx/decoder_int8.onnx', type: 'ADDED' },
        { path: 'plugins/davinci_openfx/SinhalaOFX.cpp', type: 'ADDED' },
        { path: 'studio/SubtitleStudio.cs', type: 'ADDED' },
        { path: 'scripts/diagnostics/master_portable_ssd_checkup.py', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v1.0.0-gold', date: '2026-11-24', notes: 'Golden master release: 90.5 MB INT8 ONNX, 0.1225 loss, 6 host NLE integrations, 35/35 portable audit.' },
      ],
      techStack: ['Python', 'ONNX Runtime INT8', 'Whisper + LoRA', 'C++20', 'C# WebView2', 'Lua', 'OpenFX 1.4', 'VST3', 'CMake'],
      features: [
        { title: '100% Air-Gapped INT8 ONNX', desc: 'Self-contained 90.5 MB Opset 18 model executing locally with zero cloud or API costs.', icon: 'Cpu' },
        { title: '6-Round Curriculum Training', desc: 'Trained across 8 acoustic domains driving loss from 1.5096 down to 0.1225 (-91.9%).', icon: 'Brain' },
        { title: 'Universal NLE Host Plugins', desc: 'Native OpenFX, AEGP/JSX, FCPXML, Avid SubCap, OBS, and VST3 broadcast integrations.', icon: 'Video' },
      ],
      stats: [
        { label: 'Model Footprint', value: '90.5 MB INT8' },
        { label: 'Training Loss', value: '0.1225 (-91.9%)' },
        { label: 'Portable Audit', value: '35 / 35 Pass' },
        { label: 'Host Integrations', value: '6 Pro Suites' },
      ],
      timeline: [
        { date: '2026-10-28', event: 'Acoustic Pipeline & LoRA Training', desc: 'Launched 6-round progressive curriculum fine-tuning for Sinhala ASR/STTT.' },
        { date: '2026-11-24', event: 'v1.0.0-gold Enterprise Release', desc: 'Verified 90.5 MB INT8 ONNX engine, C++20/Lua NLE plugins, and 35/35 diagnostic suite.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/Sinhala-asr-plugin',
      liveUrl: 'https://github.com/NimnaOfficial/Sinhala-asr-plugin',
      leadDev: 'K.G.L. Sandanimne',
      license: 'Proprietary (Restricted)',
      explorerRating: '5.0',
      explorerViews: '24.1k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  // =========================================================================
  // 6. CSx-PEDIA — CYBER WARFARE MATRIX & RESEARCH PLATFORM (NEW — OCT/DEC 2026)
  // =========================================================================
  {
    matchNames: ['CSx-PEDIA', 'CSx-PEDIA — Cyber Warfare Matrix & Research Platform', 'CSx Quantum Spatial Matrix Engine'],
    projectName: 'CSx-PEDIA — Cyber Warfare Matrix & Research Lab',
    version: '3.2.0',
    releaseNotes:
      'Full-stack cybersecurity intelligence portal, 3D WebGL Quantum research vault, and Quad-Protocol API command center (REST + GraphQL + gRPC-Web + SOAP 1.2) featuring DEFCON-1 Emergency Lockdown, IP Threat Firewall, Database Quarantine Circuit Breaker, and Port-443 Cloud HTTPS Mailing.',
    downloadUrl: 'https://github.com/NimnaOfficial/CSx-PEDIA/archive/refs/heads/main.zip',
    heroImg: 'from-emerald-600/30 via-cyan-950 to-black',
    published: true,
    publishedAt: '2026-12-20',
    advancedData: {
      executiveSummary:
        'CSx-PEDIA is an enterprise-grade cybersecurity research archive, software architecture vault, and DEFCON-1 administrative command matrix. Built with Next.js 14, Three.js / React Three Fiber, Express 5, Prisma 7, and Turso libSQL cloud edge databases, it fuses four distinct API protocols and live cyber-defense controls into one zero-latency platform.',
      architecture:
        'Presentation Tier deployed on Vercel Edge CDN (Next.js 14 App Router + Three.js Quantum Decryption shaders + Desktop Hardware Firewall); Logic Tier deployed on Render (Express 5 + Node.js 20 + Quad-Protocol Fusion Engine: GraphQL AST resolvers, gRPC-Web telemetry RPC, SOAP 1.2 XML token verification, and REST CRUD/PDFKit streaming); Data Tier backed by Turso libSQL (AWS ap-south-1) + Port-443 HTTPS Google Apps Script / Brevo / Resend Mail Engine + Discord <20ms webhooks.',
      addedFeatures:
        '\n- Quad-Protocol API Fusion Engine unifying REST, GraphQL, gRPC-Web, and SOAP 1.2 XML.\n- Cyber Defense Command Portal: one-click DEFCON-1 Lockdown, live Visited IP Threat Filtering (whitelist/blacklist with absolute admin IP immunity), and Database Connection Quarantine with in-memory fallback.\n- Pure Port-443 Cloud Mailing Engine (Google Apps Script Webhook Relay + Brevo REST + Resend HTTPS), completely eliminating blocked SMTP ports.\n- Dynamic Production URL Interceptor guaranteeing live csx-pedia.vercel.app verification links.\n- 3D WebGL Quantum Decryption Core (/verify) and high-performance native PDFKit dossier export.',
      changedUpdates:
        '\n- Synchronized complete GitHub portfolio (21+ systems) and 37 deep research papers directly into Turso libSQL.\n- Upgraded persistent multi-tier admin session vault preventing abandonment during active DEFCON-1 emergencies.',
      fixedBugs:
        '\n- Resolved Render outbound SMTP ENETUNREACH port-465 blocks by migrating 100% to Port-443 HTTPS relays.\n- Patched Contact & Feedback guest/authenticated sender identity resolution.',
      breakingChanges:
        '\n- Legacy nodemailer/SMTP transport permanently removed; requires EMAIL_RELAY_URL or BREVO_API_KEY.',
      migrationLog:
        'Set TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, JWT_SECRET, FRONTEND_URL, and EMAIL_RELAY_URL in Render; set NEXT_PUBLIC_API_URL in Vercel.',
      codeSnippet: `// CSx-PEDIA Quad-Protocol + Port-443 Cloud Dispatcher
export const PROTOCOL_MATRIX = {
  knowledgeGraph: '/api/graphql',  // Zero-overfetch AST resolvers
  realtimeTelemetry: '/api/grpc',  // Sub-30ms gRPC-Web frames
  identityVerify: '/api/soap',     // Immutable SOAP 1.2 XML envelopes
  vaultAndPdf: '/api/releases',    // REST CRUD + native PDFKit streams
};`,
      codeTrace: [
        { path: 'backend/src/routes/graphql.routes.ts', type: 'ADDED' },
        { path: 'backend/src/routes/grpc.routes.ts', type: 'ADDED' },
        { path: 'backend/src/routes/soap.routes.ts', type: 'ADDED' },
        { path: 'backend/src/middleware/securityGuard.ts', type: 'ADDED' },
        { path: 'backend/src/utils/sendEmail.ts', type: 'CHANGED' },
      ],
      versionTrack: [
        { version: 'v3.2.0', date: '2026-12-20', notes: 'Full GitHub + 37-paper Turso synchronization, Port-443 Google Apps Script/Brevo relay, dynamic origin guard.' },
        { version: 'v3.0.0', date: '2026-10-30', notes: 'Quad-Protocol API fusion (REST/GraphQL/gRPC/SOAP) and DEFCON-1 Cyber Defense Portal.' },
      ],
      techStack: ['Next.js 14', 'TypeScript', 'Three.js / R3F', 'Express 5', 'Prisma 7', 'Turso libSQL', 'GraphQL', 'gRPC-Web', 'SOAP 1.2'],
      features: [
        { title: 'Quad-Protocol API Matrix', desc: 'Purpose-built routing across GraphQL, gRPC-Web, SOAP 1.2 XML, and REST endpoints.', icon: 'Network' },
        { title: 'DEFCON-1 Cyber Defense', desc: 'Instant global lockdown, real-time IP firewall, and DB Hold circuit breaker with admin immunity.', icon: 'Shield' },
        { title: 'Port-443 Cloud Mail Engine', desc: 'Multi-engine HTTPS relay immune to datacenter SMTP port blocking with <20ms Discord alerts.', icon: 'Mail' },
      ],
      stats: [
        { label: 'API Protocols', value: '4 Unified' },
        { label: 'Research Vault', value: '37 Papers' },
        { label: 'Systems Indexed', value: '22 Cores' },
        { label: 'Alert Latency', value: '<20 ms' },
      ],
      timeline: [
        { date: '2026-05-27', event: 'CSx CORE Genesis', desc: 'Initialized Next.js 3D WebGL vault and Express/Prisma backend.' },
        { date: '2026-10-30', event: 'Quad-Protocol & DEFCON-1 Launch', desc: 'Shipped GraphQL/gRPC/SOAP fusion, Cyber Defense portal, and Resend/HTTPS relay.' },
        { date: '2026-12-20', event: 'v3.2.0 Master Data Hydration', desc: 'Synced full NimnaOfficial GitHub ecosystem and 46 research documents into Turso Cloud.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/CSx-PEDIA',
      liveUrl: 'https://csx-pedia.vercel.app',
      leadDev: 'K.G.L. Sandanimne',
      license: 'ISC',
      explorerRating: '5.0',
      explorerViews: '28.9k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  // =========================================================================
  // 7. PIXMATH STUDIO — BIDIRECTIONAL MATH <-> PIXEL ENGINE (NEW — OCT 2026)
  // =========================================================================
  {
    matchNames: ['PixMath', 'PixMath Studio', 'PixMath Studio — Bidirectional Math ↔ Pixel Engine'],
    projectName: 'PixMath Studio — Bidirectional Math ↔ Pixel Engine',
    version: '1.4.0',
    releaseNotes:
      'Bidirectional cyber-physical workstation bridging continuous mathematical equations and discrete pixel graphics: Forward Math-to-GLSL 60–120 FPS WebGL2/WebGPU synthesis and Reverse Image-to-Math symbolic extraction via PyTorch SIREN/KAN & PySR over RabbitMQ/Redis microservices.',
    downloadUrl: 'https://github.com/NimnaOfficial/PixMath/archive/refs/heads/main.zip',
    heroImg: 'from-amber-600/35 via-orange-950 to-black',
    published: true,
    publishedAt: '2026-10-28',
    advancedData: {
      executiveSummary:
        'PixMath Studio is an asynchronous distributed microservice workstation combining real-time GPU shader compilation with neural symbolic regression. Forward Mode compiles algebraic formulas directly into sandboxed WebGL2/ModernGL fragment shaders at 60–120 FPS, while Reverse Mode extracts compact closed-form symbolic equations from raster images using Implicit Neural Representations (SIREN/KAN) and Genetic Programming (PySR).',
      architecture:
        'Decoupled React 19 + Vite 6 + Tailwind 4 + WebGL2/WebGPU browser studio communicating with Python 3.11 FastAPI/PyTorch compute workers orchestrated via RabbitMQ AMQP job queues and Redis Pub/Sub telemetry channels. Includes an AST Security Sandbox preventing shader/expression DoS attacks and ModernGL headless EGL rendering.',
      addedFeatures:
        '\n- Forward Mode (R^2 x R -> RGB): compiles algebraic expressions into 60–120 FPS GPU fragment shaders.\n- Reverse Mode (RGB -> Math): extracts symbolic equations via PyTorch SIREN/KAN neural fields and PySR evolutionary regression.\n- Asynchronous distributed worker topology mediated by RabbitMQ AMQP and Redis Pub/Sub.\n- AST Security Sandbox neutralizing infinite-loop and resource-exhaustion payloads.',
      changedUpdates:
        '\n- Upgraded frontend studio to React 19, Vite 6.4, and Tailwind CSS 4.0 with live parameter scrubbing.',
      fixedBugs:
        '\n- Hardened headless ModernGL EGL context cleanup across concurrent RabbitMQ worker jobs.',
      breakingChanges:
        '\n- Requires RabbitMQ broker and Redis instance for asynchronous reverse-extraction workers.',
      migrationLog:
        'Launch RabbitMQ & Redis via Docker Compose, start Python PyTorch worker, and run Vite studio frontend.',
      codeSnippet: `# PixMath Reverse Engine — SIREN Implicit Neural Field -> Symbolic AST
model = SirenMLP(in_features=2, hidden_features=256, out_features=3, omega_0=30.0)
train_inr(model, target_rgb_tensor, steps=1500)
symbolic_expr = pysr_distill_closed_form(model, ast_sandbox_max_depth=8)`,
      codeTrace: [
        { path: 'backend/workers/siren_kan_extractor.py', type: 'ADDED' },
        { path: 'backend/sandbox/ast_guard.py', type: 'ADDED' },
        { path: 'frontend/src/engine/webgl2Compiler.ts', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v1.4.0', date: '2026-10-28', notes: 'Complete bidirectional WebGL2 + PyTorch SIREN/KAN + RabbitMQ/Redis microservices launch.' },
      ],
      techStack: ['TypeScript', 'React 19', 'Vite 6', 'WebGL2 / WebGPU', 'Python 3.11', 'PyTorch (SIREN/KAN)', 'ModernGL', 'RabbitMQ', 'Redis'],
      features: [
        { title: 'Forward Math → GLSL', desc: 'Zero-lag 60–120 FPS algebraic compilation into live GPU fragment shaders.', icon: 'Sparkles' },
        { title: 'Reverse Image → Equation', desc: 'Neural field fitting (SIREN/KAN) distilled into compact symbolic formulas via PySR.', icon: 'Brain' },
        { title: 'RabbitMQ + Redis Workers', desc: 'Distributed async job queues with real-time Pub/Sub telemetry and AST DoS protection.', icon: 'Server' },
      ],
      stats: [
        { label: 'Shader Frame Rate', value: '60–120 FPS' },
        { label: 'Neural Backbones', value: 'SIREN / KAN' },
        { label: 'Broker Stack', value: 'RabbitMQ + Redis' },
        { label: 'Frontend', value: 'React 19 + Vite 6' },
      ],
      timeline: [
        { date: '2026-09-30', event: 'Architecture & Shader Compiler', desc: 'Built AST-to-GLSL forward compiler and security sandbox.' },
        { date: '2026-10-28', event: 'v1.4.0 Bidirectional Release', desc: 'Integrated PyTorch SIREN/KAN reverse extraction over RabbitMQ/Redis workers.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/PixMath',
      liveUrl: 'https://github.com/NimnaOfficial/PixMath',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.9',
      explorerViews: '17.3k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  // =========================================================================
  // 8. INSTAPULSE — ANDROID RELATIONSHIP INTELLIGENCE ENGINE (NEW — SEP 2026)
  // =========================================================================
  {
    matchNames: ['InstaPulse', 'InstarPulse', 'InstaPulse — Relationship Intelligence Engine'],
    projectName: 'InstaPulse — Relationship Intelligence Engine',
    version: '1.2.0',
    releaseNotes:
      'Native Android SDK 36 Kotlin 2.2 & Jetpack Compose Material 3 social graph intelligence application providing reciprocity metrics, Bento Grid audience segmentation (Traitors/Fans/Mutuals/Whitelist), and human-paced batch action queues.',
    downloadUrl: 'https://github.com/NimnaOfficial/InstarPulse/archive/refs/heads/main.zip',
    heroImg: 'from-pink-600/35 via-rose-950 to-black',
    published: true,
    publishedAt: '2026-09-28',
    advancedData: {
      executiveSummary:
        'InstaPulse is a native Android social-graph analytics application engineered with Kotlin 2.2.10, Jetpack Compose Material 3, and StateFlow coroutines. It delivers real-time reciprocity percentages, follower-health ratios, VIP whitelists, and rate-safe human-paced batch execution queues.',
      architecture:
        'MVVM unidirectional data flow on Android SDK 36 (Gradle 9.3.1 Kotlin DSL) utilizing StateFlow & Coroutines for reactive UI state, Coil Compose for async avatar rendering, structured JSON persistence, and integrated authenticated Web session cookie synchronization.',
      addedFeatures:
        '\n- Bento Intelligence Grid segmenting Non-Followers (Traitors), Loyal Fans, Mutuals, Recents, and VIP Protected Whitelist.\n- Real-time Reciprocity %, Follower Ratio health multiplier, and Net Delta live tracking.\n- Multi-select Batch Action Queue with floating glass HUD, human pacing delays, and pause/resume controls.\n- Instant search, Verified/Private/Public quick filters, and 5-way sorting.',
      changedUpdates:
        '\n- Added cinematic neon pulse radar entrance and anamorphic light-sweep Compose animations.',
      fixedBugs:
        '\n- Stabilized background cookie sync detection across multi-account Android WebView sessions.',
      breakingChanges:
        '\n- Targets Android SDK 36 with Kotlin 2.2.10 and Gradle 9.3.1.',
      migrationLog:
        'Open project in Android Studio, sync Gradle 9.3.1 Kotlin DSL, and deploy debug/release APK.',
      codeSnippet: `// InstaPulse — Reactive Social Graph Segmentation (Kotlin StateFlow)
val bentoMetrics: StateFlow<GraphTelemetry> = combine(followers, following, whitelist) { f, g, vip ->
    GraphTelemetry(
        reciprocityPct = (f.intersect(g).size * 100f) / g.size.coerceAtLeast(1),
        nonFollowers = g.subtract(f).filterNot { it.id in vip },
        loyalFans = f.subtract(g)
    )
}.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), GraphTelemetry.EMPTY)`,
      codeTrace: [
        { path: 'app/src/main/java/com/instapulse/ui/BentoGridScreen.kt', type: 'ADDED' },
        { path: 'app/src/main/java/com/instapulse/queue/HumanPacedQueue.kt', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v1.2.0', date: '2026-09-28', notes: 'Bento Intelligence Grid, VIP Whitelist, and human-paced batch queue HUD.' },
      ],
      techStack: ['Kotlin 2.2', 'Jetpack Compose', 'Material 3', 'Android SDK 36', 'Coroutines / StateFlow', 'TypeScript', 'Python'],
      features: [
        { title: 'Bento Intelligence Grid', desc: 'Instant classification of Mutuals, Loyal Fans, Non-Followers, and VIP Whitelist.', icon: 'Grid' },
        { title: 'Human-Paced Action Queue', desc: 'Pause/resume multi-select execution queue with safe jitter pacing.', icon: 'Clock' },
        { title: 'Live Graph Telemetry', desc: 'Calculates reciprocity %, follower-health multipliers, and net delta logs.', icon: 'Activity' },
      ],
      stats: [
        { label: 'Target SDK', value: 'Android 36' },
        { label: 'Kotlin Engine', value: 'v2.2.10' },
        { label: 'Sort Modes', value: '5-Way' },
        { label: 'UI Stack', value: 'Compose M3' },
      ],
      timeline: [
        { date: '2026-09-26', event: 'Core Engine & Web Sync', desc: 'Implemented authenticated session sync and social graph diffing.' },
        { date: '2026-09-28', event: 'v1.2.0 HUD & Batch Queue', desc: 'Shipped Bento Grid, VIP whitelist protection, and floating glass HUD.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/InstarPulse',
      liveUrl: 'https://github.com/NimnaOfficial/InstarPulse',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.8',
      explorerViews: '11.9k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },

  // =========================================================================
  // 9. BOOKSHOPAPP — C# .NET ENTERPRISE BOOKSTORE ERP (NEW — MAY 2026)
  // =========================================================================
  {
    matchNames: ['BookShopApp', 'BookShopApp — Enterprise .NET Bookstore ERP'],
    projectName: 'BookShopApp — Enterprise .NET Bookstore ERP',
    version: '1.1.0',
    releaseNotes:
      'Full-featured C# .NET Windows Forms desktop bookstore ERP unifying customer catalog browsing, shopping cart & order tracking with an isolated administrative portal for inventory, order fulfillment, and reporting.',
    downloadUrl: 'https://github.com/NimnaOfficial/BookShopApp/archive/refs/heads/main.zip',
    heroImg: 'from-indigo-600/30 via-slate-900 to-black',
    published: true,
    publishedAt: '2026-05-31',
    advancedData: {
      executiveSummary:
        'BookShopApp is a dual-role C# .NET Framework Windows Forms desktop application delivering complete bookstore commerce and administrative ERP operations—covering customer registration, dynamic catalog filtering, shopping cart checkout, order history, and admin inventory & revenue management.',
      architecture:
        'Layered C# .NET Framework WinForms architecture utilizing parameterized ADO.NET database operations, role-isolated authentication portals (Customer vs Admin), transactional order-stock locking, and modular UI controls.',
      addedFeatures:
        '\n- Dual-role authentication separating Customer Portal and Dedicated Admin Dashboard.\n- Real-time book catalog browsing, shopping cart state management, and order history tracking.\n- Administrative CRUD inventory engine, customer account moderation, and order fulfillment workflows.',
      changedUpdates:
        '\n- Enforced parameterized SQL queries across all catalog and order checkout operations.',
      fixedBugs:
        '\n- Fixed stock decrement synchronization when multiple items are checked out simultaneously.',
      breakingChanges: '\n- None.',
      migrationLog:
        'Open BookShopApp.sln in Visual Studio, attach SQL database script, update connection string, and build.',
      codeSnippet: `// BookShopApp — Parameterized Transactional Checkout (C# ADO.NET)
using var tx = conn.BeginTransaction();
using var cmd = new SqlCommand("UPDATE Books SET Stock = Stock - @Qty WHERE BookId = @Id AND Stock >= @Qty", conn, tx);
cmd.Parameters.AddWithValue("@Qty", item.Quantity);
cmd.Parameters.AddWithValue("@Id", item.BookId);
if (cmd.ExecuteNonQuery() == 0) throw new InvalidOperationException("Insufficient inventory.");
tx.Commit();`,
      codeTrace: [
        { path: 'BookShopApp/Forms/AdminDashboardForm.cs', type: 'ADDED' },
        { path: 'BookShopApp/Forms/CartCheckoutForm.cs', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v1.1.0', date: '2026-05-31', notes: 'Complete dual-portal C# .NET bookstore ERP with comprehensive documentation.' },
      ],
      techStack: ['C#', '.NET Framework', 'Windows Forms', 'SQL Server', 'ADO.NET'],
      features: [
        { title: 'Dual-Role Portals', desc: 'Dedicated customer storefront and isolated administrative ERP dashboard.', icon: 'Users' },
        { title: 'Transactional Cart & Stock', desc: 'Atomic inventory updates during multi-item customer order checkout.', icon: 'ShoppingCart' },
        { title: 'Full Inventory CRUD', desc: 'Real-time catalog creation, pricing updates, and order lifecycle control.', icon: 'Database' },
      ],
      stats: [
        { label: 'Runtime', value: 'C# .NET' },
        { label: 'Architecture', value: 'WinForms ERP' },
        { label: 'User Portals', value: '2 Isolated' },
        { label: 'Codebase', value: '88 KB C#' },
      ],
      timeline: [
        { date: '2026-05-26', event: 'Core Schema & WinForms Shell', desc: 'Designed relational bookstore tables and authentication modules.' },
        { date: '2026-05-31', event: 'v1.1.0 Stable Release', desc: 'Finalized cart checkout, admin inventory reporting, and technical docs.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/BookShopApp',
      liveUrl: 'https://github.com/NimnaOfficial/BookShopApp',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.7',
      explorerViews: '9.4k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },

  // =========================================================================
  // 10. LUMINA — UNIVERSAL UBUNTU WAYLAND DISPLAY SUITE (NEW — UPCOMING ARCH)
  // =========================================================================
  {
    matchNames: ['Lumina', 'Lumina — Universal Ubuntu Wayland Display Suite'],
    projectName: 'Lumina — Ubuntu Wayland Display Suite',
    version: '0.9.0-ARCH',
    releaseNotes:
      'Zero-root, four-component Ubuntu Wayland display management suite (Ubuntu 24.04–28.04 LTS, GNOME 46–52+) uniting a Landlock-confined Rust daemon (lumina-displayd), 18% gray GTK4/Libadwaita Display Studio, recovery CLI, and pure-GJS GNOME Shell GLSL shader extension.',
    downloadUrl: null,
    heroImg: 'from-teal-600/35 via-slate-900 to-black',
    published: false, // Upcoming flagship architecture blueprint (shows in Incoming Arc!)
    publishedAt: '2026-12-20',
    advancedData: {
      executiveSummary:
        'Synthesized from 10 Deep Research Specifications (DR-01 through DR-10) and a Master Architecture Plan, Lumina delivers NVIDIA-Control-Panel-class display calibration, per-monitor Digital Vibrance/Hue GLSL shaders, 4-tier async DDC/CI brightness control, EDID/DisplayID fingerprinting, and per-app Wayland automation with zero root daemons.',
      architecture:
        'Four strictly isolated components communicating over versioned session D-Bus (org.lumina.DisplayManager.v1): (1) single-threaded tokio+zbus 6 Landlock-confined Rust daemon (lumina-displayd, <15 MB RSS); (2) color-neutral 18% gray GTK4/Libadwaita GUI (lumina-studio); (3) offline recovery CLI (lumina-ctl); and (4) pure-GJS GNOME Shell extension (lumina-display@lumina.dev) spanning GNOME 46–52+.',
      addedFeatures:
        '\n- Complete Master Specification synthesizing DR-01 through DR-10 (630+ KB of architectural research).\n- 4,096-entry 16-bit ICC vcgt LUT + Oklch luminance-preserving GLSL shader pipeline (<0.752 ΔE00 error).\n- Zero-D3cold-wake hybrid multi-GPU engineering across Intel i915/xe, AMD amdgpu, and NVIDIA 550–615.\n- Native .deb Launchpad PPA + priority-60 udev uaccess + automated VKMS ConfigFS QEMU QA pipeline.',
      changedUpdates:
        '\n- Finalized Rust over C++23 selection (9.04 vs 6.04 weighted rubric score).',
      fixedBugs:
        '\n- Designed strict pipeline-order locking eliminating 9.86 ΔE00 preview-vs-desktop color divergence.',
      breakingChanges:
        '\n- Strictly Wayland-native targeting Ubuntu 24.04 LTS, 26.04 LTS, 26.10, and 28.04 LTS.',
      migrationLog:
        'Currently in Phase 1 implementation following Master Architecture Specification DR-01..DR-10.',
      codeSnippet: `// Lumina org.lumina.DisplayManager.v1 — Runtime Capability Probe (Rust + zbus 6)
pub async fn probe_mutter_capabilities(conn: &zbus::Connection) -> Result<DisplayCaps> {
    let state = MutterDisplayConfigProxy::new(conn).await?.get_current_state().await?;
    Ok(DisplayCaps::from_runtime_introspection(&state)) // Zero version hardcoding, zero D3cold wakes
}`,
      codeTrace: [
        { path: 'docs/refer/Final Ubuntu Wayland Display Architecture Plan.docx', type: 'ADDED' },
        { path: 'docs/refer/DR-01..DR-10', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v0.9.0-ARCH', date: '2026-12-20', notes: 'Master Architecture Specification + DR-01 through DR-10 finalized.' },
      ],
      techStack: ['Rust', 'GTK4 / Libadwaita', 'Wayland / Mutter', 'GLSL Shaders', 'D-Bus (zbus 6)', 'Landlock LSM', 'DDC/CI', 'VKMS'],
      features: [
        { title: 'Zero-Root Landlock Rust Daemon', desc: 'Sub-15 MB RSS daemon with priority-60 udev uaccess and zero D3cold GPU wakes.', icon: 'Shield' },
        { title: '0.752 ΔE00 Color Precision', desc: 'Unified 4,096-entry 16-bit ICC vcgt LUT + Oklch GLSL Digital Vibrance pipeline.', icon: 'Sliders' },
        { title: '4-Tier Async Brightness', desc: 'Decouples 240Hz UI frame clocks from 40–200ms VESA DDC/CI hardware waits.', icon: 'Sun' },
      ],
      stats: [
        { label: 'Research Specs', value: 'DR-01..DR-10' },
        { label: 'Color Accuracy', value: '0.752 ΔE00' },
        { label: 'Rust Score', value: '9.04 / 10' },
        { label: 'Target OS', value: 'Ubuntu 24–28' },
      ],
      timeline: [
        { date: '2026-12-20', event: 'Master Architecture Complete', desc: 'Published 11 conflict-free Wayland display engineering reports in CSx-PEDIA.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial',
      liveUrl: 'https://csx-pedia.vercel.app/research',
      leadDev: 'K.G.L. Sandanimne',
      license: 'GPL-3.0 / MIT',
      explorerRating: '5.0',
      explorerViews: '16.5k',
      routing: { targetExplorer: false, targetVault: false, targetUpcoming: true, targetPrototypes: true },
    },
  },

  // =========================================================================
  // 11–22. EXISTING 12 RELEASES — UPDATED & ENRICHED TO LATEST GITHUB STATE
  // =========================================================================
  {
    matchNames: ['GhostPort Systems Engine', 'GhostPort'],
    projectName: 'GhostPort Systems Engine',
    version: '1.5.0',
    releaseNotes:
      'Multi-threaded cross-platform C++20 kernel utility for zero-copy TCP port reaping, OS kernel process stasis (Windows PDH/Toolhelp32, Linux /proc, macOS Mach APIs), and real-time Docker container control.',
    downloadUrl: 'https://github.com/NimnaOfficial/GhostPort/releases/tag/v1.5.0',
    heroImg: 'from-red-600/35 via-slate-900 to-black',
    published: true,
    publishedAt: '2026-10-27',
    advancedData: {
      executiveSummary:
        'GhostPort OS v1.5.0 is an ultra-fast native C++20 daemon and interactive TUI engineered to instantly resolve locked network ports, runaway memory leaks, and aggressive Docker containers by hooking directly into Windows PDH/Toolhelp32, Linux /proc, and macOS Mach Kernel APIs.',
      architecture:
        'Zero-copy multi-threaded C++20 engine built with CMake featuring platform-native kernel adapters (Windows NtSuspendProcess/Toolhelp32, Linux /proc & SIGSTOP/SIGCONT, macOS Mach task_suspend/libproc) and asynchronous Docker daemon subsystem telemetry.',
      addedFeatures:
        '\n- Cross-platform kernel support spanning Windows, Linux (/proc), and macOS (Mach Kernel).\n- Zero-copy TCP port scanner and instant locked-port reaper.\n- Thread-level process stasis (freeze/thaw runaway processes without killing state).\n- Privilege auto-elevation and integrated Docker container control panel.',
      changedUpdates:
        '\n- Upgraded from v1.2.0 to official GitHub release v1.5.0 with global PATH installer scripts for Windows/Linux/macOS.',
      fixedBugs:
        '\n- Hardened socket handle enumeration against rapid ephemeral port churn.',
      breakingChanges: '\n- Requires C++20 compliant compiler (MSVC 19.3+, GCC 11+, Clang 14+).',
      migrationLog: 'Download v1.5.0 binary from GitHub Releases or compile with CMake.',
      codeSnippet: `// GhostPort OS v1.5.0 — Cross-Platform Kernel Stasis Hook (C++20)
bool GhostKernel::toggleProcessStasis(uint32_t pid, bool freeze) noexcept {
#if defined(_WIN32)
    return freeze ? NtSuspendProcess(hProc) == 0 : NtResumeProcess(hProc) == 0;
#elif defined(__linux__)
    return kill(static_cast<pid_t>(pid), freeze ? SIGSTOP : SIGCONT) == 0;
#endif
}`,
      codeTrace: [
        { path: 'src/kernel/windows_pdh.cpp', type: 'CHANGED' },
        { path: 'src/kernel/linux_proc.cpp', type: 'ADDED' },
        { path: 'src/kernel/macos_mach.cpp', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v1.5.0', date: '2026-10-27', notes: 'Cross-platform Windows/Linux/macOS kernel telemetry & global installer release.' },
        { version: 'v1.0.0', date: '2026-05-17', notes: 'Genesis Release — Native Windows C++20 port reaper and stasis engine.' },
      ],
      techStack: ['C++20', 'CMake', 'Windows Kernel API', 'Linux /proc', 'macOS Mach API', 'Docker CLI', 'PowerShell'],
      features: [
        { title: 'Zero-Copy Port Reaping', desc: 'Instant identification and termination of zombie listeners locking dev ports.', icon: 'Zap' },
        { title: 'Kernel Process Stasis', desc: 'Suspend and resume heavy build/container processes at the OS scheduler level.', icon: 'Cpu' },
        { title: 'Tri-OS Native Support', desc: 'Native kernel hooks across Windows, Linux, and macOS with zero JVM/Electron bloat.', icon: 'Terminal' },
      ],
      stats: [
        { label: 'Language', value: 'C++20' },
        { label: 'OS Support', value: 'Win/Linux/Mac' },
        { label: 'GitHub Releases', value: 'v1.5.0' },
        { label: 'UI Overhead', value: 'Zero-Bloat TUI' },
      ],
      timeline: [
        { date: '2026-05-17', event: 'v1.0.0 Genesis Release', desc: 'Published native Windows kernel telemetry and port management daemon.' },
        { date: '2026-10-27', event: 'v1.5.0 Tri-OS Expansion', desc: 'Added Linux /proc, macOS Mach APIs, and cross-platform global deployment.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/GhostPort',
      liveUrl: 'https://github.com/NimnaOfficial/GhostPort/releases/tag/v1.5.0',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.9',
      explorerViews: '18.6k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  {
    matchNames: ['TechFix Edge Repair System', 'TECHFIX'],
    projectName: 'TechFix Edge Repair System',
    version: '2.0.0',
    releaseNotes:
      'Enterprise multi-role Android repair management platform powered by Cloudflare Workers serverless edge and Cloudflare D1 SQLite with Haversine algorithmic geospatial branch auto-routing.',
    downloadUrl: 'https://github.com/NimnaOfficial/TECHFIX/archive/refs/heads/main.zip',
    heroImg: 'from-orange-600/35 via-slate-900 to-black',
    published: true,
    publishedAt: '2026-12-13',
    advancedData: {
      executiveSummary:
        'TechFix v2.0.0 is an enterprise Android platform (810 KB Java + Python analytics + Cloudflare Workers JS) orchestrating end-to-end device repair lifecycles. Customers, managers, and technicians synchronize in real time over Cloudflare Workers & D1 SQLite edge databases with algorithmic Haversine geospatial auto-routing.',
      architecture:
        'Native Android Retrofit 2.9 client communicating with globally distributed Cloudflare Workers edge functions backed by Cloudflare D1 SQLite. Features Haversine GPS distance calculation for automatic branch routing, multi-tier RBAC, inventory tracking, and automated financial reporting.',
      addedFeatures:
        '\n- Algorithmic Haversine geospatial auto-routing matching customer GPS coordinates to nearest active repair branches.\n- Cloudflare Workers + D1 SQLite serverless edge backend delivering sub-50ms global API latency.\n- Multi-tier RBAC portals for Customers, Branch Managers, and Field Technicians.\n- Live video product demo published on Streamable (streamable.com/x1kgdd).',
      changedUpdates:
        '\n- Expanded codebase in Dec 2026 with Python telemetry/reporting modules and upgraded edge D1 schema.',
      fixedBugs:
        '\n- Improved GPS fallback precision when coarse network location is provided on Android devices.',
      breakingChanges: '\n- Migrated legacy REST routes to Cloudflare Workers D1 edge endpoints.',
      migrationLog: 'Deploy Cloudflare Worker via Wrangler, initialize D1 SQLite schema, and configure base URL in Retrofit.',
      codeSnippet: `// TechFix Edge — Haversine Geospatial Branch Auto-Router (Cloudflare Worker)
function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371, toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}`,
      codeTrace: [
        { path: 'worker/src/routing/haversine.js', type: 'CHANGED' },
        { path: 'android/app/src/main/java/com/techfix/ApiClient.java', type: 'CHANGED' },
      ],
      versionTrack: [
        { version: 'v2.0.0', date: '2026-12-13', notes: 'Expanded multi-role Android suite, Python analytics pipeline, and Streamable demo.' },
        { version: 'v1.5.0', date: '2026-09-25', notes: 'Cloudflare Workers + D1 SQLite geospatial auto-routing release.' },
      ],
      techStack: ['Java', 'Android SDK', 'Cloudflare Workers', 'Cloudflare D1 SQLite', 'Retrofit 2.9', 'Python', 'JavaScript'],
      features: [
        { title: 'Haversine Auto-Routing', desc: 'Dynamically computes GPS distance to assign repairs to optimal service branches.', icon: 'MapPin' },
        { title: 'Cloudflare Edge D1', desc: 'Zero-cold-start serverless edge APIs with SQLite D1 persistence.', icon: 'Cloud' },
        { title: 'Multi-Tier RBAC', desc: 'Isolated operational views for customers, managers, and technicians.', icon: 'Users' },
      ],
      stats: [
        { label: 'Edge Latency', value: '<50 ms' },
        { label: 'Android Core', value: '810 KB Java' },
        { label: 'Routing Algo', value: 'Haversine GPS' },
        { label: 'Demo Video', value: 'Live Stream' },
      ],
      timeline: [
        { date: '2026-08-22', event: 'Cloudflare Edge & Android Core', desc: 'Built Workers + D1 backend and native Retrofit Android client.' },
        { date: '2026-12-13', event: 'v2.0.0 Enterprise Update', desc: 'Added Python analytics tooling and production demo showcase.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/TECHFIX',
      liveUrl: 'https://streamable.com/x1kgdd',
      videoUrl: 'https://streamable.com/x1kgdd',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.9',
      explorerViews: '17.8k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  {
    matchNames: ['Spatial 3D Developer Portfolio', 'My-Portfolio'],
    projectName: 'Spatial 3D Developer Portfolio (CS.PORTFOLIO.V3)',
    version: '3.5.0',
    releaseNotes:
      'Industrial-grade, zero-dependency Vanilla HTML5/CSS3/ES6+ portfolio showcasing AgentGate, HyperII v3.0, CSx-PEDIA, Sinhala ASR, and AquaIntel IoT v13.0 with Evolved Tactical HUD Cursor physics, Adaptive Ambient Particle Vortex, and Lenis inertial smooth scrolling.',
    downloadUrl: 'https://github.com/NimnaOfficial/My-Portfolio/archive/refs/heads/main.zip',
    heroImg: 'from-purple-600/35 via-indigo-950 to-black',
    published: true,
    publishedAt: '2026-12-20',
    advancedData: {
      executiveSummary:
        'CS.PORTFOLIO.V3 is a zero-build-dependency software engineering portfolio deployed via GitHub Pages (nimnaofficial.github.io/My-Portfolio). Built purely in Vanilla HTML5, CSS3, and ES6+, it delivers hardware-accelerated 3D DOM transforms, lerp-smoothed HUD cursor physics with chromatic aberration, HTML5 2D Canvas radial particle vortices, and Lenis inertial smooth scrolling.',
      architecture:
        'Zero-bundler vanilla web architecture deployed via GitHub Actions to GitHub Pages, featuring modular ES6 physics engines, dark/light theme-reactive 2D canvas particles, touch-aware pointer bypass, and integrated links to AgentGate HUD, HyperII v3.0 Docs, CSx-PEDIA Research Lab, and downloadable CV.',
      addedFeatures:
        '\n- Evolved Tactical HUD Cursor with lerp smoothing, angular rolling velocity physics, and chromatic aberration.\n- Adaptive Ambient Particle Vortex on HTML5 2D Canvas with zero-division-safe mouse repulsion.\n- Updated Dec 2026 showcase integrating AgentGate, HyperII v3.0, Sinhala ASR, AquaIntel IoT v13.0, and CSx-PEDIA.',
      changedUpdates:
        '\n- Refreshed portfolio v3.5.0 layout, Lenis inertial scrolling, and cross-platform live ecosystem badges.',
      fixedBugs:
        '\n- Automatically bypasses custom pointer physics on touch devices and hides cleanly when idle.',
      breakingChanges: '\n- None.',
      migrationLog: 'Zero build steps required—serve statically or deploy via GitHub Pages.',
      codeSnippet: `// CS.PORTFOLIO.V3 — Tactical HUD Cursor Lerp Physics (Vanilla ES6+)
function updateCursorPhysics(targetX, targetY) {
  pos.x += (targetX - pos.x) * 0.18;
  pos.y += (targetY - pos.y) * 0.18;
  const velocity = Math.hypot(targetX - pos.x, targetY - pos.y);
  hudEl.style.transform = \`translate3d(\${pos.x}px, \${pos.y}px, 0) rotate(\${velocity * 0.6}deg)\`;
}`,
      codeTrace: [
        { path: 'index.html', type: 'CHANGED' },
        { path: 'js/hud-cursor.js', type: 'CHANGED' },
        { path: 'js/particle-vortex.js', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v3.5.0', date: '2026-12-20', notes: 'CS.PORTFOLIO.V3 flagship update with AgentGate, HyperII v3.0, Sinhala ASR, and AquaIntel v13.0.' },
        { version: 'v3.0.0', date: '2026-06-01', notes: 'Initial 3D spatial carousel and HUD portfolio release.' },
      ],
      techStack: ['HTML5', 'CSS3', 'Vanilla ES6+', 'HTML5 Canvas 2D', 'Lenis Smooth Scroll', 'GitHub Actions', 'GitHub Pages'],
      features: [
        { title: 'Zero-Dependency 60 FPS', desc: 'Pure HTML5/CSS3/ES6+ architecture with hardware-accelerated 3D DOM transforms.', icon: 'Zap' },
        { title: 'Tactical HUD Cursor', desc: 'Lerp-smoothed angular velocity physics with automatic touch-device bypass.', icon: 'Crosshair' },
        { title: 'Adaptive Particle Vortex', desc: 'Theme-reactive radial particle canvas with safe mouse repulsion math.', icon: 'Sparkles' },
      ],
      stats: [
        { label: 'Build Deps', value: '0 (Vanilla)' },
        { label: 'License', value: 'Apache 2.0' },
        { label: 'Last Push', value: 'Dec 20, 2026' },
        { label: 'Hosting', value: 'GitHub Pages' },
      ],
      timeline: [
        { date: '2026-02-26', event: 'Portfolio V1 Launch', desc: 'Created initial vanilla 3D engineering portfolio.' },
        { date: '2026-12-20', event: 'CS.PORTFOLIO.V3 Live', desc: 'Updated with full 2026 systems catalog, AgentGate, HyperII, and CV integration.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/My-Portfolio',
      liveUrl: 'https://nimnaofficial.github.io/My-Portfolio/',
      leadDev: 'K.G.L. Sandanimne',
      license: 'Apache-2.0',
      explorerRating: '4.9',
      explorerViews: '26.2k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  {
    matchNames: ['SmartMove™ Transport Solutions', 'SmartMove'],
    projectName: 'SmartMove™ Transport Solutions',
    version: '2.4.0',
    releaseNotes:
      'Distributed multi-tier microservices transportation platform powered by Spring Cloud API Gateway, Netflix Eureka service discovery, polyglot Oracle PL/SQL + MongoDB hybrid persistence, and TypeScript/Next.js frontend.',
    downloadUrl: 'https://github.com/NimnaOfficial/SmartMove/archive/refs/heads/main.zip',
    heroImg: 'from-blue-600/35 via-slate-900 to-black',
    published: true,
    publishedAt: '2026-10-17',
    advancedData: {
      executiveSummary:
        'SmartMove™ is an enterprise transportation and logistics platform built on a distributed microservices architecture (783 KB TypeScript + 310 KB Java Spring Boot + 25 KB Oracle PL/SQL + Python analytics). All client requests route through a unified Spring Cloud API Gateway with Netflix Eureka dynamic service discovery.',
      architecture:
        'Polyglot microservices topology: Spring Cloud Gateway -> Netflix Eureka Discovery -> Domain Microservices (Booking, Fleet, Billing, Dispatch) backed by hybrid Oracle RDBMS (ACID transactions & PL/SQL procedures) and MongoDB (real-time geospatial telemetry & audit logs), served to a TypeScript web portal.',
      addedFeatures:
        '\n- Unified Spring Cloud API Gateway with Netflix Eureka load-balanced service registry.\n- Hybrid database layer uniting Oracle PL/SQL transactional integrity with MongoDB document velocity.\n- Real-time fleet tracking, automated fare calculation, and multi-role operations dashboards.',
      changedUpdates:
        '\n- Expanded TypeScript client matrix and PL/SQL stored procedure optimization in Oct 2026.',
      fixedBugs:
        '\n- Eliminated stale service-instance routing via Eureka heartbeat tuning.',
      breakingChanges: '\n- Requires Eureka Registry and hybrid Oracle/MongoDB endpoints active at boot.',
      migrationLog: 'Boot Eureka server first, followed by Spring Cloud Gateway, domain services, and frontend.',
      codeSnippet: `// SmartMove — Spring Cloud Gateway Route Definition
spring.cloud.gateway.routes[0].id=fleet-telemetry-service
spring.cloud.gateway.routes[0].uri=lb://FLEET-SERVICE
spring.cloud.gateway.routes[0].predicates[0]=Path=/api/v2/fleet/**`,
      codeTrace: [
        { path: 'api-gateway/src/main/resources/application.yml', type: 'CHANGED' },
        { path: 'db/oracle/smartmove_procedures.sql', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v2.4.0', date: '2026-10-17', notes: 'Full Spring Cloud + Eureka + Oracle/MongoDB hybrid microservices architecture.' },
      ],
      techStack: ['TypeScript', 'Java', 'Spring Cloud Gateway', 'Netflix Eureka', 'Oracle PL/SQL', 'MongoDB', 'Python'],
      features: [
        { title: 'Spring Cloud + Eureka', desc: 'Dynamic service registration, load balancing, and fault-tolerant gateway routing.', icon: 'Server' },
        { title: 'Hybrid Oracle + MongoDB', desc: 'ACID financial transactions in Oracle PL/SQL paired with high-speed MongoDB telemetry.', icon: 'Database' },
        { title: 'Unified Operations Portal', desc: 'Real-time TypeScript web interface for dispatchers, drivers, and passengers.', icon: 'Compass' },
      ],
      stats: [
        { label: 'Frontend', value: '783 KB TS' },
        { label: 'Java Services', value: '311 KB' },
        { label: 'Persistence', value: 'Oracle + Mongo' },
        { label: 'Discovery', value: 'Netflix Eureka' },
      ],
      timeline: [
        { date: '2026-10-06', event: 'Microservices Topology Setup', desc: 'Configured Spring Cloud Gateway, Eureka, and Oracle/MongoDB schemas.' },
        { date: '2026-10-17', event: 'v2.4.0 Production Milestone', desc: 'Completed full end-to-end transportation workflows and documentation.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/SmartMove',
      liveUrl: 'https://github.com/NimnaOfficial/SmartMove',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.9',
      explorerViews: '19.1k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  {
    matchNames: ['AnyGPA Edge Academic SaaS', 'AnyGPA'],
    projectName: 'AnyGPA Edge Academic SaaS',
    version: '2.0.0',
    releaseNotes:
      'AI-powered global academic GPA SaaS deployed on Wasmer Edge (WebAssembly WASI) integrating Gemini 1.5 Flash Vision OCR with 5-key automated failover, crowdsourced university grading scales, GSAP 3D tilt physics, and client-side jsPDF transcript generation.',
    downloadUrl: 'https://github.com/NimnaOfficial/AnyGPA/releases/tag/v2.0.0',
    heroImg: 'from-cyan-500/35 via-blue-950 to-black',
    published: true,
    publishedAt: '2026-06-14',
    advancedData: {
      executiveSummary:
        'ANY GPA v2.0.0 (Enterprise AI Release) empowers students worldwide to build, share, and calculate custom university grading frameworks. Powered by Wasmer Edge WASI containers and Gemini 1.5 Flash Vision OCR with 5-key failover rotation, it extracts course grades directly from uploaded PDF/image transcripts and exports verified PDF reports.',
      architecture:
        'PHP 8.2 running on Wasmer Edge WebAssembly (WASI) containers connected to cloud-native MySQL and Google Gemini 1.5 Flash Vision API, paired with a PWA frontend featuring GSAP 3.12 3D physics and client-side jsPDF transcript compilation.',
      addedFeatures:
        '\n- Gemini 1.5 Flash AI Vision OCR extracting courses and grades from PDF/Image transcripts with 5-key failover.\n- Deployed live on Wasmer Edge (anygpa.wasmer.app) via WASI runtime.\n- Global Crowdsourced Grading Strategy Builder with custom pass-mark thresholds.\n- PWA mobile HUD with GSAP 3.12 3D tilt physics and verified jsPDF transcript exports.',
      changedUpdates:
        '\n- Upgraded to official GitHub Release v2.0.0 (Enterprise AI Release).',
      fixedBugs:
        '\n- Prevented API quota interruptions using automated 5-key failover rotation.',
      breakingChanges: '\n- Requires Gemini API key pool for Vision OCR features.',
      migrationLog: 'Deploy via Wasmer CLI (wasmer deploy) and configure MySQL + Gemini env keys.',
      codeSnippet: `// AnyGPA v2.0.0 — 5-Key Failover AI Transcript OCR Router
async function extractTranscriptWithFailover(fileBase64, apiKeys) {
  for (const key of apiKeys) {
    const res = await callGemini15FlashVision(fileBase64, key);
    if (res.ok) return parseCourseGradeMatrix(await res.json());
  }
  throw new Error('All 5 Gemini OCR keys exhausted.');
}`,
      codeTrace: [
        { path: 'api/gemini_ocr_failover.php', type: 'ADDED' },
        { path: 'js/gpa_engine.js', type: 'CHANGED' },
      ],
      versionTrack: [
        { version: 'v2.0.0', date: '2026-06-14', notes: 'Enterprise AI Release: Gemini 1.5 Flash OCR + 5-key failover + Wasmer Edge.' },
        { version: 'v1.0.0', date: '2026-05-15', notes: 'Official Global SaaS Core Launch.' },
      ],
      techStack: ['PHP 8.2', 'JavaScript', 'Wasmer Edge (WASI)', 'Gemini 1.5 Flash', 'MySQL', 'GSAP 3.12', 'jsPDF', 'PWA'],
      features: [
        { title: 'Gemini 1.5 Flash OCR', desc: 'Reads PDF/image transcripts automatically with 5-key zero-downtime failover.', icon: 'Sparkles' },
        { title: 'Wasmer Edge WASI', desc: 'Ultra-low latency WebAssembly edge execution deployed globally at anygpa.wasmer.app.', icon: 'Globe' },
        { title: 'Custom Grading Scales', desc: 'Design, publish, and calculate any global university GPA framework.', icon: 'Calculator' },
      ],
      stats: [
        { label: 'AI Failover', value: '5-Key Pool' },
        { label: 'Runtime', value: 'Wasmer WASI' },
        { label: 'Live URL', value: 'wasmer.app' },
        { label: 'Release', value: 'v2.0.0 AI' },
      ],
      timeline: [
        { date: '2026-05-13', event: 'v1.0.0 Core Launch', desc: 'Launched global crowdsourced GPA engine on Wasmer Edge.' },
        { date: '2026-06-14', event: 'v2.0.0 Enterprise AI', desc: 'Integrated Gemini 1.5 Flash Vision OCR and jsPDF transcript engine.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/AnyGPA',
      liveUrl: 'https://anygpa.wasmer.app',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.9',
      explorerViews: '21.3k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: true },
    },
  },

  {
    matchNames: ['CropAssist Enterprise', 'CropAssist-webApp'],
    projectName: 'CropAssist Enterprise',
    version: '2.1.0',
    releaseNotes:
      'Open-source agricultural management platform powered by Spring Boot microservices and a 3D-accelerated Next.js TypeScript frontend connecting farmers and regional managers with real-time yield tracking and messaging.',
    downloadUrl: 'https://github.com/NimnaOfficial/CropAssist-webApp/archive/refs/heads/main.zip',
    heroImg: 'from-emerald-600/35 via-green-950 to-black',
    published: true,
    publishedAt: '2026-07-20',
    advancedData: {
      executiveSummary:
        'CropAssist is a scalable agricultural operations platform built on Spring Boot microservices and Next.js/TypeScript. It bridges farmers and agricultural managers through real-time communication, crop yield telemetry, and secure RBAC credential management.',
      architecture:
        'Decoupled Java Spring Boot microservice backend paired with a 3D-accelerated Next.js TypeScript client delivering low-latency crop telemetry, farmer-manager messaging, and inventory scheduling.',
      addedFeatures:
        '\n- Spring Boot microservices backend with JWT role-based security.\n- Real-time farmer-to-manager communication and intelligent crop yield tracking.\n- 3D-accelerated Next.js enterprise UI.',
      changedUpdates: '\n- Optimized Next.js bundle hydration and Spring API caching.',
      fixedBugs: '\n- Resolved cross-origin authentication cookie handshakes across services.',
      breakingChanges: '\n- None.',
      migrationLog: 'Launch Spring Boot services and start Next.js frontend via npm run dev.',
      codeSnippet: `// CropAssist — Spring Boot Yield Telemetry Endpoint
@GetMapping("/api/v2/crops/{farmId}/yields")
@PreAuthorize("hasAnyRole('FARMER', 'MANAGER')")
public ResponseEntity<List<YieldMetricDto>> getFarmYields(@PathVariable UUID farmId) {
    return ResponseEntity.ok(yieldService.computeSeasonalForecast(farmId));
}`,
      codeTrace: [
        { path: 'backend/src/main/java/com/cropassist/YieldController.java', type: 'ADDED' },
        { path: 'frontend/src/app/dashboard/page.tsx', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v2.1.0', date: '2026-07-20', notes: 'Full Spring Boot microservices + Next.js 3D agricultural suite (2 GitHub stars).' },
      ],
      techStack: ['TypeScript', 'Next.js', 'Java', 'Spring Boot', 'Microservices', 'REST API'],
      features: [
        { title: 'Intelligent Yield Tracking', desc: 'Monitors seasonal harvest metrics and regional agricultural forecasts.', icon: 'TrendingUp' },
        { title: 'Spring Boot Microservices', desc: 'Horizontally scalable Java service layer with RBAC security.', icon: 'Server' },
        { title: 'Real-Time Farmer Bridge', desc: 'Direct messaging and logistics coordination between farmers and managers.', icon: 'MessageSquare' },
      ],
      stats: [
        { label: 'GitHub Stars', value: '2 ★' },
        { label: 'Frontend', value: '259 KB TS' },
        { label: 'Backend', value: 'Spring Boot' },
        { label: 'Domain', value: 'AgriTech' },
      ],
      timeline: [
        { date: '2026-06-29', event: 'Platform Initialization', desc: 'Scaffolded Spring Boot microservices and Next.js frontend.' },
        { date: '2026-07-20', event: 'v2.1.0 Release', desc: 'Delivered complete yield tracking and manager-farmer operations portal.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/CropAssist-webApp',
      liveUrl: 'https://github.com/NimnaOfficial/CropAssist-webApp',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.9',
      explorerViews: '14.6k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },

  {
    matchNames: ['Beverage Demand Lakehouse Engine', 'BaveragePotential'],
    projectName: 'Beverage Demand Lakehouse Engine',
    version: '1.0.0',
    releaseNotes:
      'Data Storm 7.0 Medallion Lakehouse pipeline predicting unconstrained latent beverage demand across 20,000 Sri Lankan retail outlets by modeling stockouts as a left-censored Tobit constraint problem fused with geospatial intelligence.',
    downloadUrl: 'https://github.com/NimnaOfficial/BaveragePotential/releases/tag/v1.0.0',
    heroImg: 'from-amber-500/35 via-yellow-950 to-black',
    published: true,
    publishedAt: '2026-05-22',
    advancedData: {
      executiveSummary:
        'Official Data Storm 7.0 submission implementing an enterprise Medallion Lakehouse (Bronze -> Silver -> Gold) pipeline across 20,000 Sri Lankan retail outlets. Treats historical stockout-capped sales as a left-censored Tobit statistical problem fused with OpenStreetMap geospatial POI intelligence.',
      architecture:
        'Python data science & algorithmic Medallion pipeline generating interactive 5.4 MB geospatial HTML intelligence dashboards, fusing Tobit censored regression with spatial clustering and algorithmic market growth models.',
      addedFeatures:
        '\n- Medallion Lakehouse pipeline (Bronze raw -> Silver cleaned -> Gold latent demand features).\n- Left-censored Tobit regression recovering true unconstrained demand hidden beneath stockouts.\n- Interactive geospatial intelligence visualization across 20,000 Sri Lankan retail outlets.',
      changedUpdates: '\n- Packaged official v1.0.0 Data Storm 7.0 competition release.',
      fixedBugs: '\n- Eliminated downward bias from zero-inventory stockout intervals.',
      breakingChanges: '\n- None.',
      migrationLog: 'Run Python pipeline notebooks/scripts to regenerate Gold Lakehouse tables and HTML geospatial maps.',
      codeSnippet: `# BeveragePotential — Left-Censored Stockout Demand Reconstruction
def estimate_latent_demand(df_outlet):
    censored_mask = df_outlet['closing_stock'] <= 0
    return fit_tobit_geospatial_model(df_outlet, right_censored=censored_mask, poi_features=OSM_FEATURES)`,
      codeTrace: [
        { path: 'pipeline/medallion_lakehouse.py', type: 'ADDED' },
        { path: 'dashboard/geospatial_potential.html', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v1.0.0', date: '2026-05-22', notes: 'Data Storm 7.0 Official Submission Release.' },
      ],
      techStack: ['Python 3', 'Jupyter Notebook', 'Medallion Lakehouse', 'Tobit Regression', 'Geospatial Analytics', 'HTML5'],
      features: [
        { title: 'Left-Censored Tobit Model', desc: 'Recovers true market demand concealed by supply-chain stockouts.', icon: 'BarChart' },
        { title: '20,000 Retail Outlets', desc: 'Island-wide Sri Lankan retail outlet geospatial scoring and clustering.', icon: 'Map' },
        { title: 'Medallion Lakehouse', desc: 'Structured Bronze/Silver/Gold data engineering pipeline.', icon: 'Layers' },
      ],
      stats: [
        { label: 'Outlets Modeled', value: '20,000' },
        { label: 'Architecture', value: 'Medallion' },
        { label: 'Competition', value: 'Data Storm 7.0' },
        { label: 'Method', value: 'Tobit Censored' },
      ],
      timeline: [
        { date: '2026-05-16', event: 'Lakehouse & Tobit Modeling', desc: 'Built Bronze-to-Gold pipeline and geospatial POI enrichment.' },
        { date: '2026-05-22', event: 'v1.0.0 Data Storm 7.0 Submission', desc: 'Published interactive geospatial demand dashboard and competition release.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/BaveragePotential',
      liveUrl: 'https://github.com/NimnaOfficial/BaveragePotential/releases/tag/v1.0.0',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.9',
      explorerViews: '15.4k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },

  {
    matchNames: ['AutoHub Auto Parts E-Commerce', 'AutoPartsOnline'],
    projectName: 'AutoHub Auto Parts E-Commerce',
    version: '1.8.0',
    releaseNotes:
      'Responsive Sri Lankan automotive aftermarket e-commerce platform combining an intuitive storefront UI/UX with a hardened PHP 8.2 + MySQL backend and real-time inventory management.',
    downloadUrl: 'https://github.com/NimnaOfficial/AutoPartsOnline/archive/refs/heads/main.zip',
    heroImg: 'from-[#f97316]/35 via-slate-900 to-black',
    published: true,
    publishedAt: '2026-10-28',
    advancedData: {
      executiveSummary:
        'AutoHub (AutoPartsOnline) is a responsive automotive parts e-commerce platform deployed live at autopartsonlinex.infinityfree.me. Built with PHP 8.2, MySQL, and custom CSS3, it delivers real-time catalog filtering, cart checkout, and order tracking.',
      architecture:
        'Strict MVC PHP 8.2 server-rendered engine paired with normalized MySQL relational tables, secure session handling, and responsive mobile-ready CSS.',
      addedFeatures:
        '\n- Live automotive parts catalog with category/vehicle filtering and real-time stock checks.\n- Hardened PHP session cart, order tracking, and administrative inventory portal.\n- Live cloud deployment at autopartsonlinex.infinityfree.me (2 GitHub stars).',
      changedUpdates: '\n- Updated documentation and refined storefront styling in Oct 2026.',
      fixedBugs: '\n- Patched search parameter sanitization and checkout session persistence.',
      breakingChanges: '\n- None.',
      migrationLog: 'Import SQL schema into MySQL and configure database credentials in config.php.',
      codeSnippet: `<?php
// AutoHub — Prepared Catalog Query (PHP 8.2 PDO)
$stmt = $pdo->prepare("SELECT id, sku, title, price, stock FROM auto_parts WHERE category = ? AND stock > 0");
$stmt->execute([$category]);
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));`,
      codeTrace: [{ path: 'src/controllers/CatalogController.php', type: 'CHANGED' }],
      versionTrack: [
        { version: 'v1.8.0', date: '2026-10-28', notes: 'Live storefront polish and expanded technical documentation.' },
      ],
      techStack: ['PHP 8.2', 'MySQL', 'CSS3', 'HTML5', 'JavaScript'],
      features: [
        { title: 'Live Auto Parts Storefront', desc: 'Responsive browsing and instant part availability across Sri Lanka.', icon: 'ShoppingBag' },
        { title: 'Secure PHP 8.2 Backend', desc: 'Prepared SQL queries and session-protected checkout flows.', icon: 'Shield' },
      ],
      stats: [
        { label: 'GitHub Stars', value: '2 ★' },
        { label: 'Live Site', value: 'Online' },
        { label: 'Backend', value: 'PHP 8.2' },
        { label: 'Database', value: 'MySQL' },
      ],
      timeline: [
        { date: '2026-02-04', event: 'Storefront Launch', desc: 'Built and deployed AutoHub e-commerce platform.' },
        { date: '2026-10-28', event: 'v1.8.0 Maintenance Update', desc: 'Updated storefront assets and technical documentation.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/AutoPartsOnline',
      liveUrl: 'https://autopartsonlinex.infinityfree.me/',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.8',
      explorerViews: '15.2k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },

  {
    matchNames: ['EDU.0 Telegram Conversion Engine', 'EDU.-0-project'],
    projectName: 'EDU.0 Telegram Conversion Engine',
    version: '1.1.0',
    releaseNotes:
      'Asynchronous, Dockerized Python Telegram bot (@edu_0_bot) extracting H5P interactive learning modules and compiling them entirely in RAM (zero-disk io.BytesIO) into modern 16:9 PPTX decks and typography-rich PDF handouts.',
    downloadUrl: 'https://github.com/NimnaOfficial/EDU.-0-project/archive/refs/heads/main.zip',
    heroImg: 'from-sky-500/35 via-indigo-950 to-black',
    published: true,
    publishedAt: '2026-06-26',
    advancedData: {
      executiveSummary:
        'EDU.0 is a cloud-native, asynchronous Telegram automation engine (@edu_0_bot) that parses interactive H5P academic packages into clean ASTs and dynamically generates modern 16:9 PowerPoint (.pptx) decks and PDF handouts—operating 100% in RAM with zero temporary disk I/O.',
      architecture:
        'Dockerized asynchronous Python service processing uploaded H5P archives strictly within io.BytesIO virtual memory buffers, transforming JSON/HTML slide trees into python-pptx widescreen presentations and PDF documents.',
      addedFeatures:
        '\n- Zero-disk in-memory (io.BytesIO) H5P extraction eliminating disk I/O bottlenecks and file leaks.\n- Automatic 16:9 modern PPTX slide compilation and typography-rich PDF handout export.\n- Live Telegram Bot deployment at t.me/edu_0_bot.',
      changedUpdates: '\n- Added Dockerfile for one-command cloud deployment.',
      fixedBugs: '\n- Improved handling of nested H5P image media references inside RAM buffers.',
      breakingChanges: '\n- None.',
      migrationLog: 'Build Docker image with TELEGRAM_BOT_TOKEN environment variable.',
      codeSnippet: `# EDU.0 — Zero-Disk In-Memory H5P to 16:9 PPTX Compiler
with zipfile.ZipFile(io.BytesIO(h5p_bytes)) as archive:
    ast = parse_h5p_content_json(archive.read("content/content.json"))
    output_buf = io.BytesIO()
    compile_widescreen_pptx(ast, archive).save(output_buf)
    await bot.send_document(chat_id, output_buf.getvalue(), filename="handout.pptx")`,
      codeTrace: [{ path: 'bot/h5p_ram_compiler.py', type: 'ADDED' }],
      versionTrack: [
        { version: 'v1.1.0', date: '2026-06-26', notes: 'Zero-disk Dockerized Telegram H5P-to-PPTX/PDF engine live at @edu_0_bot.' },
      ],
      techStack: ['Python', 'Docker', 'Telegram Bot API', 'H5P Parser', 'python-pptx', 'PDF Generation', 'AsyncIO'],
      features: [
        { title: 'Zero-Disk RAM Pipeline', desc: 'Processes every H5P package in io.BytesIO with zero temp disk writes.', icon: 'Zap' },
        { title: 'Instant 16:9 PPTX & PDF', desc: 'Converts interactive web lessons into clean printable handouts in seconds.', icon: 'FileText' },
      ],
      stats: [
        { label: 'Disk Writes', value: '0 Bytes' },
        { label: 'Aspect Ratio', value: '16:9 Widescreen' },
        { label: 'Live Bot', value: '@edu_0_bot' },
        { label: 'Deployment', value: 'Docker' },
      ],
      timeline: [
        { date: '2026-06-25', event: 'RAM Compiler & Bot Core', desc: 'Engineered H5P AST parser and in-memory PPTX/PDF generators.' },
        { date: '2026-06-26', event: 'v1.1.0 Live Bot Launch', desc: 'Deployed Docker container serving @edu_0_bot on Telegram.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/EDU.-0-project',
      liveUrl: 'https://t.me/edu_0_bot',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.9',
      explorerViews: '13.8k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },

  {
    matchNames: ['Lanka Washing Hybrid ERP & Portal', 'LankaWashingApp', 'LankaWashingSite'],
    projectName: 'Lanka Washing Hybrid ERP & Portal',
    version: '2.0.0',
    releaseNotes:
      'Hybrid enterprise laundry ecosystem uniting a 404 KB Java desktop ERP (inventory, finance, staff operations) with a live PHP customer web booking & tracking portal (lankawashing.infinityfree.me).',
    downloadUrl: 'https://github.com/NimnaOfficial/LankaWashingApp/releases/tag/v1.0.0',
    heroImg: 'from-blue-500/30 via-cyan-950 to-black',
    published: true,
    publishedAt: '2026-06-07',
    advancedData: {
      executiveSummary:
        'A dual-platform laundry operations suite bridging LankaWashingApp (404 KB Java desktop ERP for inventory, billing, and employee operations) and LankaWashingSite (220 KB PHP customer booking & live order-tracking web portal at lankawashing.infinityfree.me).',
      architecture:
        'Shared relational MySQL core accessed simultaneously by a Java Swing/JDBC desktop ERP client for internal staff and a PHP/HTML/CSS/JS public web platform for online bookings and live order status lookup.',
      addedFeatures:
        '\n- Unified MySQL database syncing online customer bookings directly into desktop ERP queues.\n- Java desktop ERP with financial ledgers, inventory consumption, and employee management.\n- Live PHP web booking portal deployed at lankawashing.infinityfree.me.',
      changedUpdates: '\n- Published v1.0.0 binary release for LankaWashingApp desktop ERP.',
      fixedBugs: '\n- Synchronized order status transitions across desktop and web sessions.',
      breakingChanges: '\n- None.',
      migrationLog: 'Connect both Java desktop JDBC config and PHP web portal to shared MySQL instance.',
      codeSnippet: `// LankaWashing Hybrid ERP — Shared Order Queue Sync (Java JDBC)
PreparedStatement ps = conn.prepareStatement("UPDATE laundry_orders SET status = ? WHERE order_code = ?");
ps.setString(1, "READY_FOR_DELIVERY");
ps.setString(2, orderCode);
ps.executeUpdate();`,
      codeTrace: [
        { path: 'LankaWashingApp/src/erp/OrderManager.java', type: 'ADDED' },
        { path: 'LankaWashingSite/booking.php', type: 'ADDED' },
      ],
      versionTrack: [
        { version: 'v2.0.0', date: '2026-06-07', notes: 'Unified Java Desktop ERP + PHP Live Web Portal synchronization.' },
      ],
      techStack: ['Java', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'JDBC'],
      features: [
        { title: 'Hybrid Desktop + Web', desc: 'Java ERP for internal operations synced live with PHP customer bookings.', icon: 'Layers' },
        { title: 'Finance & Staff Control', desc: 'End-to-end order lifecycle, inventory tracking, and payroll modules.', icon: 'Briefcase' },
      ],
      stats: [
        { label: 'Desktop ERP', value: '404 KB Java' },
        { label: 'Web Portal', value: '437 KB PHP/Web' },
        { label: 'Live Portal', value: 'Online' },
        { label: 'Architecture', value: 'Hybrid ERP' },
      ],
      timeline: [
        { date: '2026-02-07', event: 'ERP & Web Genesis', desc: 'Built parallel Java desktop ERP and PHP booking portal.' },
        { date: '2026-06-07', event: 'v2.0.0 Hybrid Release', desc: 'Published desktop release and synchronized live web deployment.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/LankaWashingApp',
      liveUrl: 'https://lankawashing.infinityfree.me',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.8',
      explorerViews: '12.9k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },

  {
    matchNames: ['Smart Crop Supply ERP', 'SmartCropSupplyManagementSystem'],
    projectName: 'Smart Crop Supply ERP',
    version: '1.2.0',
    releaseNotes:
      'Role-based Java desktop agricultural supply-chain ERP managing farmers, crop inventories, buyer procurement requests, and automated analytics reports with MySQL persistence.',
    downloadUrl: 'https://github.com/NimnaOfficial/SmartCropSupplyManagementSystem/archive/refs/heads/main.zip',
    heroImg: 'from-lime-600/30 via-emerald-950 to-black',
    published: true,
    publishedAt: '2026-02-09',
    advancedData: {
      executiveSummary:
        'Smart Crop Supply Management System is a role-based Java desktop ERP (135 KB Java + MySQL) streamlining agricultural supply chains—tracking registered farmers, seasonal crop stock, buyer procurement orders, and managerial reports.',
      architecture:
        'Java Swing desktop application structured with DAO persistence patterns over MySQL JDBC, enforcing strict role-based UI views and automated supply-chain reporting.',
      addedFeatures:
        '\n- Farmer registration, crop inventory batching, and buyer procurement order workflows.\n- Role-based access control and automated MySQL reporting views.',
      changedUpdates: '\n- Added agricultural topic tagging and stabilized JDBC connection pooling.',
      fixedBugs: '\n- Prevented negative crop stock allocation on concurrent buyer approvals.',
      breakingChanges: '\n- None.',
      migrationLog: 'Import MySQL database schema and launch compiled JAR with MySQL Connector/J.',
      codeSnippet: `// SmartCropSupply — Buyer Procurement Fulfillment (Java)
cropDao.fulfillBuyerOrder(orderId, cropBatchId, requestedKg);`,
      codeTrace: [{ path: 'src/dao/CropInventoryDAO.java', type: 'ADDED' }],
      versionTrack: [
        { version: 'v1.2.0', date: '2026-02-09', notes: 'Complete role-based Java + MySQL agricultural supply ERP.' },
      ],
      techStack: ['Java', 'MySQL', 'JDBC', 'Swing UI'],
      features: [
        { title: 'Farmer & Crop Ledger', desc: 'Tracks farm origin, harvest batches, and real-time storage quantities.', icon: 'Leaf' },
        { title: 'Buyer Order Matching', desc: 'Links procurement requests directly to available regional supply.', icon: 'Truck' },
      ],
      stats: [
        { label: 'Core Engine', value: '135 KB Java' },
        { label: 'Database', value: 'MySQL' },
        { label: 'Access Control', value: 'Role-Based' },
        { label: 'Domain', value: 'Smart Agri' },
      ],
      timeline: [
        { date: '2026-01-17', event: 'System Initialization', desc: 'Created Java desktop ERP architecture and MySQL schema.' },
        { date: '2026-02-09', event: 'v1.2.0 Completion', desc: 'Completed buyer matching, inventory tracking, and reporting.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/SmartCropSupplyManagementSystem',
      liveUrl: 'https://github.com/NimnaOfficial/SmartCropSupplyManagementSystem',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.7',
      explorerViews: '10.2k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },

  {
    matchNames: ['Automated Robotic Water Tank', 'AutomatedWaterTank'],
    projectName: 'Automated Robotic Water Tank (Hardware v12)',
    version: '12.0.0',
    releaseNotes:
      'Embedded C++ hardware robotics controller and hydraulic automation baseline (43 KB technical specification) serving as the predecessor hardware platform to AquaIntel IoT v13.0.',
    downloadUrl: 'https://github.com/NimnaOfficial/AutomatedWaterTank/archive/refs/heads/main.zip',
    heroImg: 'from-cyan-700/30 via-slate-900 to-black',
    published: true,
    publishedAt: '2026-10-28',
    advancedData: {
      executiveSummary:
        'AutomatedWaterTank (Hardware v12.0) is the embedded C++ robotic hydraulic control baseline featuring ultrasonic level measurement, solenoid valve control, pump relay protection, and extensive 43 KB hardware engineering documentation—later evolved into the dual-core FreeRTOS AquaIntel IoT v13.0 SCADA suite.',
      architecture:
        'Single-node embedded C++ microcontroller firmware driving ultrasonic sensors, Hall-effect flow meters, and relay-switched 12V pump/solenoid actuators.',
      addedFeatures:
        '\n- Automated ultrasonic water-level sensing and threshold-based pump control.\n- Comprehensive 43 KB hardware wiring, relay safety, and firmware specification.',
      changedUpdates: '\n- Documented full migration path to AquaIntel IoT v13.0 dual-core FreeRTOS SCADA.',
      fixedBugs: '\n- Added ultrasonic signal debouncing against tank surface turbulence.',
      breakingChanges: '\n- Superseded for cloud/mobile SCADA deployments by AquaIntel IoT v13.0 (Smart-WaterTank).',
      migrationLog: 'Flash C++ firmware to microcontroller or upgrade to AquaIntel IoT v13.0.',
      codeSnippet: `// AutomatedWaterTank v12 — Ultrasonic Threshold Control Loop (C++)
float levelPct = computeCalibratedLevelPct(readMedianUltrasonicCm());
if (levelPct < MIN_THRESHOLD_PCT) activateFillSequence();
else if (levelPct >= MAX_THRESHOLD_PCT) haltFillSequence();`,
      codeTrace: [{ path: 'src/water_tank_controller.cpp', type: 'ADDED' }],
      versionTrack: [
        { version: 'v12.0.0', date: '2026-10-28', notes: 'Complete C++ robotic water tank hardware controller & 43 KB engineering manual.' },
      ],
      techStack: ['C++', 'Embedded Robotics', 'ESP32 / Arduino', 'Ultrasonic Sensors', 'Relay Control'],
      features: [
        { title: 'Embedded C++ Control', desc: 'Autonomous pump and valve actuation driven by ultrasonic telemetry.', icon: 'Cpu' },
        { title: 'Hardware Baseline', desc: '43 KB wiring, safety, and calibration blueprint powering AquaIntel v13.0.', icon: 'Wrench' },
      ],
      stats: [
        { label: 'Firmware', value: '51 KB C++' },
        { label: 'Docs Size', value: '43 KB Spec' },
        { label: 'Evolution', value: '→ AquaIntel v13' },
        { label: 'Domain', value: 'Robotics/IoT' },
      ],
      timeline: [
        { date: '2026-08-20', event: 'Robotic Rig Construction', desc: 'Assembled hydraulic sensors, valves, and C++ firmware.' },
        { date: '2026-10-28', event: 'v12.0.0 Hardware Spec', desc: 'Published full 43 KB documentation prior to v13.0 SCADA evolution.' },
      ],
      githubUrl: 'https://github.com/NimnaOfficial/AutomatedWaterTank',
      liveUrl: 'https://github.com/NimnaOfficial/AutomatedWaterTank',
      leadDev: 'K.G.L. Sandanimne',
      license: 'MIT',
      explorerRating: '4.8',
      explorerViews: '11.4k',
      routing: { targetExplorer: true, targetVault: true, targetUpcoming: false, targetPrototypes: false },
    },
  },
];
