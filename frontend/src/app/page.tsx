"use client";
import { API_URL, getToken, handleSafeAdminLogout } from '@/lib/api';
import { useRef, useEffect, useState, useMemo, type MutableRefObject } from 'react';
import { useRouter } from 'next/navigation';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Box, Cylinder, Sphere, TorusKnot, Sparkles, MeshDistortMaterial, PresentationControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { 
  User, Settings, Star, LogOut, LayoutDashboard
} from 'lucide-react'; 
import Link from 'next/link';

import BottomNav, { type UserRole } from '@/components/BottomNav';
import CustomCursor from '@/components/CustomCursor';
import NextGenButton from '@/components/NextGenButton';
import ThemeToggle from '@/components/ThemeToggle';
import { useTheme } from '@/context/ThemeContext';
import Footer from '@/components/Footer';
import BootSequence from '@/components/BootSequence';
import LiveClock from '@/components/LiveClock';
import { motion, AnimatePresence } from 'framer-motion';

// ==========================================
// 1. MASSIVE DIGITAL TECH OBJECTS (GPU-OPTIMIZED — ZERO MATERIAL LEAKS)
// ==========================================

function DigitalLaptop({ active }: { active: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const mats = useMemo(() => ({
    chassis: new THREE.MeshStandardMaterial({ color: '#020813', metalness: 0.9, roughness: 0.15 }),
    keys: new THREE.MeshStandardMaterial({ color: '#000000', wireframe: true, emissive: '#0ea5e9', emissiveIntensity: 0.3 }),
    trackpad: new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4 }),
    screen: new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#00f0ff', emissiveIntensity: 1.5, wireframe: true }),
  }), []);

  useEffect(() => () => { Object.values(mats).forEach(m => m.dispose()); }, [mats]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const s = THREE.MathUtils.damp(groupRef.current.scale.x, active ? 0.68 : 0, 7, delta);
    groupRef.current.scale.setScalar(s);
    groupRef.current.visible = s > 0.01;
  });

  return (
    <group ref={groupRef} scale={0} position={[0, -0.2, 0]}>
      <Box args={[2.4, 0.08, 1.8]} position={[0, 0, 0]} material={mats.chassis} />
      <Box args={[2.1, 0.081, 0.8]} position={[0, 0, -0.2]} material={mats.keys} />
      <Box args={[0.8, 0.082, 0.4]} position={[0, 0, 0.55]} material={mats.trackpad} />
      <group position={[0, 0.04, -0.9]} rotation={[-0.2, 0, 0]}>
        <Box args={[2.4, 1.6, 0.05]} position={[0, 0.8, 0.025]} material={mats.chassis} />
        <Box args={[2.3, 1.5, 0.01]} position={[0, 0.8, 0.055]} material={mats.screen} />
      </group>
      {active && <Sparkles count={30} scale={2} size={1.5} color="#00f0ff" position={[0, 0.8, -0.5]} />}
    </group>
  );
}

function DigitalFlask({ active }: { active: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const mats = useMemo(() => ({
    glass: new THREE.MeshPhysicalMaterial({ color: '#0ea5e9', metalness: 0.15, roughness: 0.08, transparent: true, opacity: 0.42, clearcoat: 1, emissive: '#0284c7', emissiveIntensity: 0.35 }),
    rim: new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.8, roughness: 0.2 }),
    core: new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#00f0ff', emissiveIntensity: 2, wireframe: true }),
  }), []);

  useEffect(() => () => { Object.values(mats).forEach(m => m.dispose()); }, [mats]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const s = THREE.MathUtils.damp(groupRef.current.scale.x, active ? 0.68 : 0, 7, delta);
    groupRef.current.scale.setScalar(s);
    groupRef.current.visible = s > 0.01;
  });

  return (
    <group ref={groupRef} scale={0} position={[0, -0.8, 0]}>
      <Cylinder args={[0.3, 1.2, 1.8, 24]} position={[0, 0.9, 0]} material={mats.glass} />
      <Cylinder args={[0.3, 0.3, 0.8, 24]} position={[0, 2.2, 0]} material={mats.glass} />
      <Cylinder args={[0.35, 0.35, 0.1, 24]} position={[0, 2.65, 0]} material={mats.rim} />
      <Cylinder args={[0.4, 1.15, 1.2, 24]} position={[0, 0.65, 0]} material={mats.core} />
      {active && <Sparkles count={36} scale={1.5} size={2.5} speed={1.5} color="#ffffff" position={[0, 1.5, 0]} />}
    </group>
  );
}

const HELIX_INDICES = Array.from({ length: 12 }, (_, i) => ({ i, y: (i - 5.5) * 0.3, rot: i * 0.4 }));

function DataHelix({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const mats = useMemo(() => ({
    cyan: new THREE.MeshStandardMaterial({ color: '#00f0ff', emissive: '#00f0ff', emissiveIntensity: 2 }),
    indigo: new THREE.MeshStandardMaterial({ color: '#4f46e5', emissive: '#4f46e5', emissiveIntensity: 2 }),
    bar: new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.3 }),
  }), []);

  useEffect(() => () => { Object.values(mats).forEach(m => m.dispose()); }, [mats]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const s = THREE.MathUtils.damp(ref.current.scale.x, active ? 0.68 : 0, 7, delta);
    ref.current.scale.setScalar(s);
    ref.current.visible = s > 0.01;
    if (ref.current.visible) ref.current.rotation.y = state.clock.elapsedTime * 0.5;
  });

  return (
    <group scale={0} ref={ref}>
      {HELIX_INDICES.map(({ i, y, rot }) => (
        <group key={i} position={[0, y, 0]} rotation={[0, rot, 0]}>
          <Sphere args={[0.15, 12, 12]} position={[0.8, 0, 0]} material={mats.cyan} />
          <Sphere args={[0.15, 12, 12]} position={[-0.8, 0, 0]} material={mats.indigo} />
          <Cylinder args={[0.02, 0.02, 1.6, 8]} rotation={[0, 0, Math.PI / 2]} material={mats.bar} />
        </group>
      ))}
    </group>
  );
}

function DigitalLedgerBook({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const mats = useMemo(() => ({
    cover: new THREE.MeshStandardMaterial({ color: '#020617', metalness: 0.9, roughness: 0.15 }),
    pages: new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#00f0ff', emissiveIntensity: 1.5, wireframe: true }),
    spine: new THREE.MeshStandardMaterial({ color: '#0ea5e9', metalness: 0.7, roughness: 0.2 }),
  }), []);

  useEffect(() => () => { Object.values(mats).forEach(m => m.dispose()); }, [mats]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const s = THREE.MathUtils.damp(ref.current.scale.x, active ? 0.68 : 0, 7, delta);
    ref.current.scale.setScalar(s);
    ref.current.visible = s > 0.01;
    if (ref.current.visible) ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
  });

  return (
    <group scale={0} ref={ref} rotation={[0.4, 0, 0]}>
      <Box args={[1.8, 0.05, 2.4]} position={[-0.9, 0, 0]} rotation={[0, 0, 0.1]} material={mats.cover} />
      <Box args={[1.8, 0.05, 2.4]} position={[0.9, 0, 0]} rotation={[0, 0, -0.1]} material={mats.cover} />
      <Box args={[1.7, 0.1, 2.3]} position={[-0.85, 0.1, 0]} rotation={[0, 0, 0.1]} material={mats.pages} />
      <Box args={[1.7, 0.1, 2.3]} position={[0.85, 0.1, 0]} rotation={[0, 0, -0.1]} material={mats.pages} />
      <Cylinder args={[0.15, 0.15, 2.4, 14]} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} material={mats.spine} />
    </group>
  );
}

function CPUMicrochip({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const mats = useMemo(() => ({
    pcb: new THREE.MeshStandardMaterial({ color: '#020617', metalness: 0.9, roughness: 0.2 }),
    die: new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.7, roughness: 0.3 }),
    grid: new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#4f46e5', emissiveIntensity: 3, wireframe: true }),
  }), []);

  useEffect(() => () => { Object.values(mats).forEach(m => m.dispose()); }, [mats]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const s = THREE.MathUtils.damp(ref.current.scale.x, active ? 0.68 : 0, 7, delta);
    ref.current.scale.setScalar(s);
    ref.current.visible = s > 0.01;
    if (ref.current.visible) ref.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  return (
    <group scale={0} ref={ref} rotation={[0.6, 0, 0]}>
      <Box args={[3, 0.1, 3]} material={mats.pcb} />
      <Box args={[1.5, 0.12, 1.5]} material={mats.die} />
      <Box args={[1.2, 0.14, 1.2]} material={mats.grid} />
      {active && <Sparkles count={40} scale={2.5} size={2} color="#00f0ff" position={[0, 0.5, 0]} />}
    </group>
  );
}

function QuantumPortal({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const mats = useMemo(() => ({
    knot: new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#a855f7', emissiveIntensity: 1.5, wireframe: true }),
    core: new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#00f0ff', emissiveIntensity: 3, wireframe: true }),
  }), []);

  useEffect(() => () => { Object.values(mats).forEach(m => m.dispose()); }, [mats]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const s = THREE.MathUtils.damp(ref.current.scale.x, active ? 0.68 : 0, 7, delta);
    ref.current.scale.setScalar(s);
    ref.current.visible = s > 0.01;
    if (ref.current.visible) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3;
      ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <group scale={0} ref={ref}>
      <TorusKnot args={[1, 0.3, 48, 12]} material={mats.knot} />
      <Sphere args={[0.6, 20, 20]} material={mats.core} />
      {active && <Sparkles count={55} scale={4} size={2.5} color="#a855f7" />}
    </group>
  );
}

// ==========================================
// 2. THEME ENGINE & LIGHTING (ZERO PER-FRAME ALLOCATIONS)
// ==========================================
const LIGHT_BG_COLOR = new THREE.Color('#f8fafc');
const DARK_BG_COLOR = new THREE.Color('#01030a');

function SceneLighting({ isLight }: { isLight: boolean }) {
  useFrame((state, delta) => {
    const targetBg = isLight ? LIGHT_BG_COLOR : DARK_BG_COLOR;
    if (state.scene.background instanceof THREE.Color) {
      state.scene.background.lerp(targetBg, Math.min(1, 4 * delta));
    }
  });

  return (
    <>
      <ambientLight intensity={isLight ? 0.8 : 0.25} />
      <directionalLight position={[5, 10, 5]} intensity={isLight ? 2 : 4} color={isLight ? "#3b82f6" : "#00f0ff"} />
      <directionalLight position={[-5, -10, -5]} intensity={2} color={isLight ? "#94a3b8" : "#4f46e5"} />
    </>
  );
}

function SystemEngine({
  scrollRef,
  activeSection,
}: {
  scrollRef: MutableRefObject<{ section: number; velocity: number }>;
  activeSection: number;
}) {
  const engineGroup = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const [idleState, setIdleState] = useState(0);

  useEffect(() => {
    if (activeSection !== 0) return;
    const interval = setInterval(() => setIdleState(prev => (prev + 1) % 3), 4000);
    return () => clearInterval(interval);
  }, [activeSection]);

  useFrame((state, delta) => {
    const { section, velocity } = scrollRef.current;
    // Decay scroll velocity smoothly to 0 so liquid settles when scrolling stops
    scrollRef.current.velocity = THREE.MathUtils.damp(velocity, 0, 8, delta);
    const isScrolling = Math.abs(scrollRef.current.velocity) > 6;

    if (engineGroup.current) {
      const targetY = section === 0 ? 0.8 : 0;
      let targetX = 0;
      if (section === 1) targetX = -2.5;
      if (section === 2) targetX = 2.5;
      if (section === 3) targetX = -2.5;

      const smoothSpeed = 4.0;
      engineGroup.current.position.y = THREE.MathUtils.damp(engineGroup.current.position.y, targetY, smoothSpeed, delta);
      engineGroup.current.position.x = THREE.MathUtils.damp(engineGroup.current.position.x, targetX, smoothSpeed, delta);

      const mouseX = (state.pointer.x * Math.PI) / 6;
      const mouseY = (state.pointer.y * Math.PI) / 6;
      engineGroup.current.rotation.y = THREE.MathUtils.damp(engineGroup.current.rotation.y, mouseX + Math.sin(state.clock.elapsedTime * 0.3) * 0.1, smoothSpeed, delta);
      engineGroup.current.rotation.x = THREE.MathUtils.damp(engineGroup.current.rotation.x, -mouseY, smoothSpeed, delta);
    }

    if (liquidRef.current) {
      const targetScale = isScrolling ? 1.02 : 0;
      const s = THREE.MathUtils.damp(liquidRef.current.scale.x, targetScale, 6, delta);
      const targetStretchY = isScrolling ? s * (1.8 + Math.min(1.5, Math.abs(scrollRef.current.velocity * 0.04))) : s;
      liquidRef.current.scale.set(s, targetStretchY, s);
      liquidRef.current.visible = s > 0.01;
    }
  });

  return (
    <PresentationControls global config={{ mass: 2, tension: 300 }} snap={{ mass: 4, tension: 800 }} rotation={[0, 0, 0]} polar={[-0.4, 0.4]} azimuth={[-1, 1]}>
      <group ref={engineGroup}>
        <mesh ref={liquidRef} scale={0} visible={false} position={[0, 0.25, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshDistortMaterial color="#000" emissive="#0ea5e9" emissiveIntensity={3} distort={0.7} speed={4} wireframe={true} />
        </mesh>
        <DigitalLaptop active={activeSection === 0 && idleState === 0} />
        <DigitalFlask active={activeSection === 0 && idleState === 1} />
        <DataHelix active={activeSection === 0 && idleState === 2} />
        <DigitalLedgerBook active={activeSection === 1} />
        <CPUMicrochip active={activeSection === 2} />
        <QuantumPortal active={activeSection === 3} />
      </group>
    </PresentationControls>
  );
}

// ==========================================
// 3. MASTER PAGE ASSEMBLY
// ==========================================

export default function WelcomePage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState(0);
  const scrollRef = useRef({ section: 0, velocity: 0 });
  const { isLightMode, toggleTheme } = useTheme();
  const lastScrollY = useRef(0);

  // 🔹 DYNAMIC AUTHENTICATION & USER STATE
  const [hasToken, setHasToken] = useState(false);
  const [viewerRole, setViewerRole] = useState<UserRole>('guest');
  const [userData, setUserData] = useState<any>(null);
  const [isProfileHovered, setIsProfileHovered] = useState(false);

  const [isSystemBooting, setIsSystemBooting] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (token) {
      const fetchUserData = async () => {
        try {
          const res = await fetch(`${API_URL}/api/auth/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const result = await res.json();
            setUserData(result.data);
            setHasToken(true);
            setViewerRole(result.data?.role === 'admin' ? 'admin' : 'user');
          } else {
            setHasToken(false);
            setViewerRole('guest');
            const role = localStorage.getItem('userRole');
            if (role !== 'admin') {
              localStorage.removeItem('matrix_token');
            }
          }
        } catch (err) {
          console.error("Failed to fetch user matrix data", err);
          setHasToken(false);
          setViewerRole('guest');
        }
      };
      fetchUserData();
    } else {
      setHasToken(false);
      setViewerRole('guest');
    }

    // Boot Logic
    const hasBooted = sessionStorage.getItem('csxpedia_booted');
    if (!hasBooted) {
      setIsSystemBooting(true);
      const failsafe = setTimeout(() => {
        setIsSystemBooting(false);
        sessionStorage.setItem('csxpedia_booted', 'true');
      }, 5500);
      return () => clearTimeout(failsafe);
    }
  }, []);

  const handleBootComplete = () => {
    setIsSystemBooting(false);
    sessionStorage.setItem('csxpedia_booted', 'true');
  };

  const handleLogout = async () => {
    await handleSafeAdminLogout(() => {
      localStorage.removeItem('userRole');
      setHasToken(false);
      setViewerRole('guest');
      setUserData(null);
      router.push('/auth');
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const windowHeight = window.innerHeight || 1;
      const section = Math.min(3, Math.max(0, Math.round(currentScroll / windowHeight)));
      const velocity = currentScroll - lastScrollY.current;
      scrollRef.current.section = section;
      scrollRef.current.velocity = velocity;
      lastScrollY.current = currentScroll;
      // Only trigger React state update when crossing into a new section (0..3), NOT on every scroll pixel!
      setActiveSection(prev => (prev === section ? prev : section));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const textPrimary = isLightMode ? "text-slate-900" : "text-white";
  const textSecondary = isLightMode ? "text-slate-600" : "text-slate-400";
  const accentText = isLightMode ? "text-blue-600" : "text-cyan-400";
  const glassBg = isLightMode ? "bg-white/95 border-slate-200 shadow-2xl" : "bg-[#010308]/90 border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)]";
  
  const cardCyan = isLightMode ? "bg-white/60 border-white/50 shadow-[0_20px_60px_rgba(0,0,0,0.08)]" : "bg-[#030b1c]/80 border-cyan-500/50 shadow-[0_0_60px_rgba(34,211,238,0.2)]";
  const cardIndigo = isLightMode ? "bg-white/60 border-white/50 shadow-[0_20px_60px_rgba(0,0,0,0.08)]" : "bg-[#030b1c]/80 border-indigo-500/50 shadow-[0_0_60px_rgba(79,70,229,0.2)]";
  const cardPurple = isLightMode ? "bg-white/60 border-white/50 shadow-[0_20px_60px_rgba(0,0,0,0.08)]" : "bg-[#030b1c]/80 border-purple-500/50 shadow-[0_0_60px_rgba(168,85,247,0.2)]";

  return (
    <main className={`relative transition-colors duration-700 font-sans cursor-none overflow-x-hidden ${isLightMode ? 'bg-[#f8fafc]' : 'bg-[#01030a]'}`}>
      
      <AnimatePresence>
        {isSystemBooting && <BootSequence onComplete={handleBootComplete} />}
      </AnimatePresence>
      
      <CustomCursor />
      <ThemeToggle isLight={isLightMode} toggleTheme={toggleTheme} />

      {/* ==========================================
          HEADER (DYNAMIC DATABASE PROFILE INJECTION)
          ========================================== */}
      <div className="fixed top-0 left-0 right-0 z-50 pt-6 px-6 lg:px-12 flex justify-end items-start pointer-events-none">
        {hasToken && (
          <div className="flex items-center space-x-4 pointer-events-auto">
            <div className="relative" onMouseEnter={() => setIsProfileHovered(true)} onMouseLeave={() => setIsProfileHovered(false)}>
              <div className={`flex items-center space-x-4 px-6 py-2.5 rounded-full backdrop-blur-xl cursor-pointer transition-colors duration-700 ${glassBg}`}>
                <LiveClock className="text-xs tracking-widest hidden sm:block transition-colors duration-500 text-cyan-400" separatorClassName={textSecondary} />
                <div className={`w-px h-4 hidden sm:block ${isLightMode ? 'bg-slate-300' : 'bg-slate-800'}`} />
                <div className="flex items-center space-x-3 group">
                  
                  {/* DYNAMIC PROFILE PICTURE */}
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 p-[1.5px] transition-all duration-500 shrink-0 overflow-hidden">
                    <div className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden ${isLightMode ? 'bg-white' : 'bg-[#010205]'}`}>
                      {userData?.profilePic ? (
                        <img src={userData.profilePic} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <User size={12} className={textPrimary} />
                      )}
                    </div>
                  </div>

                  {/* DYNAMIC FULL NAME */}
                  <span className={`text-xs font-black uppercase tracking-widest transition-colors ${textPrimary} group-hover:text-cyan-400`}>
                    {userData ? (userData.fullName || 'OPERATOR') : 'GUEST'}
                  </span>

                </div>
              </div>

              <AnimatePresence>
                {isProfileHovered && (
                  <motion.div initial={{ opacity: 0, y: 15, scale: 0.9, rotateX: -20 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} exit={{ opacity: 0, y: 15, scale: 0.9, rotateX: -20 }} transition={{ type: "spring", stiffness: 100, damping: 20 }} className={`absolute right-0 mt-3 w-56 rounded-2xl backdrop-blur-2xl p-2 flex flex-col transform-gpu shadow-2xl ${glassBg}`}>
                    <Link href="/dashboard" className={`flex items-center px-4 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${isLightMode ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-300 hover:bg-white/5'}`}>
                      <LayoutDashboard size={14} className="mr-3 text-cyan-400" /> Personal Matrix
                    </Link>
                    <Link href="/settings" className={`flex items-center px-4 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${isLightMode ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-300 hover:bg-white/5'}`}>
                      <Settings size={14} className="mr-3 text-cyan-400" /> Identity & Settings
                    </Link>
                    <Link href="/settings?tab=saved" className={`flex items-center px-4 py-3 text-xs font-bold uppercase tracking-widest text-cyan-500 rounded-xl transition-all group ${isLightMode ? 'hover:bg-cyan-50' : 'hover:bg-cyan-500/10'}`}>
                      <Star size={14} className="mr-3 text-cyan-400 group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" /> Authored Vault
                    </Link>
                    <div className={`h-px w-full my-1 ${isLightMode ? 'bg-slate-200' : 'bg-slate-800/50'}`} />
                    <button type="button" aria-label="Terminate Link" onClick={handleLogout} className={`flex items-center px-4 py-3 text-xs font-bold uppercase tracking-widest text-red-500 rounded-xl transition-all group ${isLightMode ? 'hover:bg-red-50' : 'hover:bg-red-500/10'}`}>
                      <LogOut size={14} className="mr-3 text-red-500 group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" /> Terminate Link
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      <div className={`fixed inset-0 z-0 pointer-events-none transition-all duration-1000`}>
        <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.25]} gl={{ powerPreference: "high-performance", antialias: false, stencil: false }}>
          <color attach="background" args={['#01030a']} />
          <SceneLighting isLight={isLightMode} />
          <Sparkles count={90} scale={20} size={1.5} speed={0.35} opacity={isLightMode ? 0.2 : 0.6} color={isLightMode ? "#3b82f6" : "#00f0ff"} />
          <Float speed={1.8} rotationIntensity={0.1} floatIntensity={0.3}>
            <SystemEngine scrollRef={scrollRef} activeSection={activeSection} />
          </Float>
          <EffectComposer multisampling={0}>
            <Bloom luminanceThreshold={isLightMode ? 0.8 : 0.15} mipmapBlur levels={4} intensity={isLightMode ? 0.9 : 2.2} radius={0.7} />
          </EffectComposer>
        </Canvas>
      </div>

      <div className={`relative z-10 transition-all duration-1000 pointer-events-none`}>
        {/* SEC. 0: Added pb-40 to prevent collision with the bottom nav bar */}
        <section className="h-screen flex flex-col items-center justify-end pb-40 px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 0.5 }} className="max-w-4xl text-center">
            <h1 className={`text-4xl md:text-5xl font-black tracking-tight mb-3 transition-colors duration-500 ${textPrimary} drop-shadow-[0_0_40px_rgba(34,211,238,0.3)]`}>
              Engineering <span className={`${accentText} font-light italic`}>Intelligence.</span>
            </h1>
            <p className={`text-sm md:text-base font-light tracking-wide max-w-lg mx-auto mb-10 transition-colors duration-500 ${textSecondary}`}>
              A comprehensive repository of data science research, algorithmic structures, and advanced spatial web integrations.
            </p>
            <div className="flex flex-col items-center space-y-3 opacity-70">
              <span className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-colors duration-500 ${accentText}`}>Initialize Sequence</span>
              <motion.div animate={{ y: [0, 15, 0], opacity: [0.2, 1, 0.2] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className={`w-[2px] h-12 bg-gradient-to-b ${isLightMode ? 'from-blue-500' : 'from-cyan-400'} to-transparent shadow-[0_0_20px_rgba(34,211,238,1)]`} />
            </div>
          </motion.div>
        </section>

        {/* SEC. 1: DYNAMIC RESEARCH/EXPLORE ACCESS */}
        <section className="h-screen flex flex-col items-end justify-center px-10 md:px-32">
          <motion.div initial={{ opacity: 0, x: 100, rotateY: 10 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: false, amount: 0.4 }} transition={{ type: "spring", stiffness: 100, damping: 20 }} className={`max-w-xl text-right pointer-events-auto backdrop-blur-2xl p-12 rounded-3xl border transition-all duration-500 ${cardCyan}`}>
            <h2 className={`text-4xl font-bold mb-6 transition-colors duration-500 ${textPrimary}`}>
              {hasToken ? 'Research & Data Cores' : 'Public Exploration'}
            </h2>
            <p className={`font-light leading-relaxed mb-10 text-lg transition-colors duration-500 ${textSecondary}`}>
              {hasToken 
                ? 'Access your highly classified data science research and analytical models.' 
                : 'Explore publicly available algorithmic structures. Advanced data access requires authorization.'}
            </p>
            <div className="flex justify-end pointer-events-auto" onClick={() => router.push(hasToken ? '/research' : '/explore')}>
              <NextGenButton>{hasToken ? 'Access Research Hub' : 'Explore Public Data'}</NextGenButton>
            </div>
          </motion.div>
        </section>

        {/* SEC. 2: PROTECTED PROJECTS ACCESS */}
        <section className="h-screen flex flex-col items-start justify-center px-10 md:px-32">
          <motion.div initial={{ opacity: 0, x: -100, rotateY: -10 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: false, amount: 0.4 }} transition={{ type: "spring", stiffness: 100, damping: 20 }} className={`max-w-xl text-left pointer-events-auto backdrop-blur-2xl p-12 rounded-3xl border transition-all duration-500 ${cardIndigo}`}>
            <h2 className={`text-4xl font-bold mb-6 transition-colors duration-500 ${textPrimary}`}>Project Pipelines</h2>
            <p className={`font-light leading-relaxed mb-10 text-lg transition-colors duration-500 ${textSecondary}`}>
              Analyze deployed architectures and active system nodes. Available strictly for authorized architectural review and system monitoring.
            </p>
            <div className="pointer-events-auto" onClick={() => router.push(hasToken ? '/projects' : '/auth')}>
              <NextGenButton>{hasToken ? 'View Architectures' : 'Authenticate for Access'}</NextGenButton>
            </div>
          </motion.div>
        </section>

        {/* SEC. 3: CONTACT ACCESS */}
        <section className="h-[100vh] flex flex-col items-end justify-center px-10 md:px-32 pb-32">
          <motion.div initial={{ opacity: 0, x: 100, rotateY: 10 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: false, amount: 0.4 }} transition={{ type: "spring", stiffness: 100, damping: 20 }} className={`max-w-xl text-right pointer-events-auto backdrop-blur-2xl p-12 rounded-3xl border transition-all duration-500 ${cardPurple}`}>
            <h2 className={`text-4xl font-bold mb-6 transition-colors duration-500 ${textPrimary}`}>Transmission</h2>
            <p className={`font-light leading-relaxed mb-10 text-lg transition-colors duration-500 ${textSecondary}`}>
              Open a secure channel to initiate system collaborations, data integrations, or secure API access. Awaiting incoming signals.
            </p>
            <div className="flex justify-end pointer-events-auto">
              <Link href="/contact">
                <NextGenButton>Establish Link</NextGenButton>
              </Link>
            </div>
          </motion.div>
        </section>
      </div>

      <div className="pointer-events-auto relative z-20">
        <Footer isLight={isLightMode} currentRole={viewerRole} />
      </div>
      <BottomNav currentRole={viewerRole} />
    </main>
  );
}