"use client";
import { API_URL, fetchWithRetry, getToken } from '@/lib/api';
import { fetchGraphQL } from '@/lib/protocols';
import { useState, useMemo, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Search, Filter, Star, Eye, Clock, Database, Code2, Hexagon, Lock, Compass, X, Loader2, ArrowUpRight, ShieldAlert, KeyRound } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Box, Icosahedron, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

import BottomNav, { type UserRole } from '@/components/BottomNav';
import CustomCursor from '@/components/CustomCursor';
import ThemeToggle from '@/components/ThemeToggle';
import { useTheme } from '@/context/ThemeContext';
import Footer from '@/components/Footer';

// ==========================================
// 1. DYNAMIC CATEGORIES & NODES
// ==========================================
const CATEGORIES = ['All', 'Research', 'Projects'];
const SORTS = ['Recent Updates', 'Most Viewed', 'Top Rated'];

const HIDDEN_NODES = [
  { text: "SECTOR 7G // CLASSIFIED", pos: [4, 3, -3] as [number, number, number] },
  { text: "QUANTUM REGISTRY: ONLINE", pos: [-5, -2, 4] as [number, number, number] },
  { text: "LATENCY: 0.04ms", pos: [2, -4, -2] as [number, number, number] },
  { text: "SYSTEM ARCHITECTURE V9", pos: [-3, 4, -5] as [number, number, number] },
  { text: "OPTICAL LINK STABLE", pos: [6, 1, 1] as [number, number, number] }
];

// 🔥 THE FIX: Syntax Sanitizer to prevent raw markdown/HTML in preview cards
const stripMarkdown = (text: string) => {
  if (!text) return '';
  return text
    .replace(/<[^>]*>?/gm, '') // Remove HTML tags
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1') // Remove markdown links but keep text
    .replace(/([*~_`#])/g, '') // Remove formatting chars like **, ##, ~~
    .replace(/\n/g, ' ') // Remove newlines
    .trim();
};

// ==========================================
// 2. MAGNETIC PHYSICS WRAPPER
// ==========================================
function MagneticWrapper({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={reset} animate={{ x: position.x, y: position.y }} transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}>
      {children}
    </motion.div>
  );
}

// ==========================================
// 3. EXPLORABLE 3D BACKGROUND (MEMOIZED — ZERO LEAK / ZERO JANK)
// ==========================================
const STATIC_CUBE_POSITIONS: [number, number, number][] = [
  [-6.2, 3.8, -2.5], [5.4, -3.1, 1.8], [-3.8, -4.2, -1.2], [7.1, 2.5, -3.4],
  [-7.5, -1.4, 2.6], [2.4, 4.9, 1.2], [-1.9, -2.6, 3.8], [4.6, 1.2, -4.1],
  [-5.1, 2.2, 3.1], [6.2, -4.4, -1.8], [0.8, 3.3, -3.6], [-4.3, -0.8, -4.2],
  [3.5, -1.9, 3.4], [-2.2, 4.6, -0.9],
];

function DataConstellation({ isLight, exploreMode }: { isLight: boolean, exploreMode: boolean }) {
  const gridRef = useRef<THREE.Group>(null);

  const wireMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: isLight ? '#94a3b8' : '#0ea5e9',
        wireframe: true,
        transparent: true,
        opacity: isLight ? 0.07 : 0.05,
      }),
    [isLight]
  );

  useEffect(() => {
    return () => {
      wireMaterial.dispose();
    };
  }, [wireMaterial]);

  useFrame((_, delta) => {
    if (gridRef.current && !exploreMode) {
      gridRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <>
      <OrbitControls
        enableZoom={exploreMode}
        enablePan={exploreMode}
        enableRotate={true}
        maxDistance={25}
        minDistance={2}
        dampingFactor={0.04}
        enableDamping={true}
        zoomSpeed={0.8}
      />

      <group ref={gridRef} position={[0, 0, -4]}>
        <Icosahedron args={[10, 2]} material={wireMaterial} />

        {STATIC_CUBE_POSITIONS.map((pos, i) => (
          <Float key={i} speed={1.3} rotationIntensity={0.5} floatIntensity={1.0} position={pos}>
            <Box args={[0.22, 0.22, 0.22]}>
              <meshStandardMaterial
                color={isLight ? '#0284c7' : '#00f0ff'}
                roughness={0.25}
                metalness={0.8}
                emissive={isLight ? '#0284c7' : '#00f0ff'}
                emissiveIntensity={0.45}
                wireframe={i % 2 === 0}
              />
            </Box>
          </Float>
        ))}

        {HIDDEN_NODES.map((node, i) => (
          <Float key={`txt-${i}`} speed={1.2} floatIntensity={0.8} position={node.pos}>
            <Text fontSize={0.4} color={isLight ? '#2563eb' : '#22d3ee'} anchorX="center" anchorY="middle" material-transparent={true} material-opacity={isLight ? 0.45 : 0.65}>
              {node.text}
            </Text>
          </Float>
        ))}
      </group>
    </>
  );
}

// ==========================================
// 4. MAIN EXPLORE COMPONENT
// ==========================================
export default function ExplorePage() {
  const router = useRouter();
  const { isLightMode, toggleTheme } = useTheme();
  const [exploreMode, setExploreMode] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSort, setActiveSort] = useState('Recent Updates');

  const [realData, setRealData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [connectionError, setConnectionError] = useState(false);
  const [retryNonce, setRetryNonce] = useState(0);
  const [viewerRole, setViewerRole] = useState<UserRole>('guest');
  const [selectedPreview, setSelectedPreview] = useState<any | null>(null);

  const { scrollYProgress, scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 500], [0, -100]);
  const headerOpacity = useTransform(scrollY, [0, 300], [1, 0.2]);

  // Verify real viewer session (never trust localStorage role alone)
  useEffect(() => {
    const verifyViewer = async () => {
      const token = getToken();
      if (!token) {
        setViewerRole('guest');
        return;
      }
      try {
        const res = await fetch(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const json = await res.json();
          const role = json?.data?.role === 'admin' ? 'admin' : 'user';
          setViewerRole(role);
        } else {
          setViewerRole('guest');
        }
      } catch {
        setViewerRole('guest');
      }
    };
    verifyViewer();
  }, []);

  // Dismiss preview modal with Escape key
  useEffect(() => {
    if (!selectedPreview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPreview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPreview]);

  const handleCardSelect = (item: any) => {
    if (viewerRole === 'guest') {
      // Guest security policy: guests can ONLY view the safe preview of that specific card,
      // never fetching or navigating into full /research or /projects windows.
      setSelectedPreview(item);
      return;
    }
    if (item.href) {
      router.push(item.href);
    }
  };

  // ==========================================
  // LIVE DATA HYDRATION (WITH CLOUD COLD-START RETRY)
  // ==========================================
  useEffect(() => {
    const fetchMatrixData = async () => {
      setIsLoading(true);
      setConnectionError(false);
      try {
        let combinedData: any[] = [];
        let gotResponse = false;

        try {
          const gqlQuery = `
            query GetExploreCatalog {
              researchArticles(limit: 100) {
                id
                title
                slug
                content
                type
                published
                createdAt
                categoryName
                advancedData
              }
              projects(publishedOnly: true) {
                id
                projectName
                version
                releaseNotes
                downloadUrl
                heroImg
                advancedData
                published
                publishedAt
                createdAt
              }
            }
          `;
          const data = await fetchGraphQL<{ researchArticles: any[]; projects: any[] }>(gqlQuery, {}, { ttlMs: 45000, bypassCache: retryNonce > 0 });
          gotResponse = true;

          if (data?.researchArticles) {
            const mappedPosts = data.researchArticles.filter((p: any) => p.published).map((p: any) => {
              let adv = {} as any;
              try { if (p.advancedData) adv = JSON.parse(p.advancedData); } catch (e) {}
              return {
                id: `post_${p.id}`,
                rawId: p.id,
                href: `/research/${p.id}`,
                title: p.title,
                type: p.categoryName || p.type || 'Research',
                category: 'Research',
                rating: String(adv.metadata?.explorerRating || '4.9'),
                views: String(adv.metadata?.explorerViews || '12.0k'),
                date: new Date(p.createdAt).toLocaleDateString(),
                preview: stripMarkdown(p.content).substring(0, 175) + (stripMarkdown(p.content).length > 175 ? '...' : ''),
                tags: Array.isArray(adv.metadata?.topics) ? adv.metadata.topics.slice(0, 4) : [],
                status: 'Active',
                icon: Database,
                file: `research_${p.id.substring(0, 4)}.md`,
                timestamp: new Date(p.createdAt).getTime(),
              };
            });
            combinedData = [...combinedData, ...mappedPosts];
          }

          if (data?.projects) {
            const mappedReleases = data.projects.filter((r: any) => r.published).map((r: any) => {
              let radv = {} as any;
              try { if (r.advancedData) radv = JSON.parse(r.advancedData); } catch (e) {}
              const dateSrc = r.publishedAt || r.createdAt;
              return {
                id: `release_${r.id}`,
                rawId: r.id,
                href: `/projects/${r.id}`,
                title: r.projectName,
                type: 'Project',
                category: 'Projects',
                rating: String(radv.explorerRating || '4.9'),
                views: String(radv.explorerViews || '15.0k'),
                date: new Date(dateSrc).toLocaleDateString(),
                preview: stripMarkdown(r.releaseNotes).substring(0, 175) + (stripMarkdown(r.releaseNotes).length > 175 ? '...' : ''),
                tags: Array.isArray(radv.techStack) ? radv.techStack.slice(0, 5) : [],
                version: r.version,
                status: 'Active',
                icon: Hexagon,
                file: `v${r.version}.sys`,
                timestamp: new Date(dateSrc).getTime(),
              };
            });
            combinedData = [...combinedData, ...mappedReleases];
          }
        } catch {
          // Resilient REST Fallback
          const [postsRes, releasesRes] = await Promise.all([
            fetchWithRetry(`${API_URL}/api/posts`).catch(() => null),
            fetchWithRetry(`${API_URL}/api/releases`).catch(() => null),
          ]);

          if (postsRes && postsRes.ok) {
            gotResponse = true;
            const postsJson = await postsRes.json();
            const mappedPosts = (postsJson.data || []).filter((p: any) => p.published).map((p: any) => {
              let adv = {} as any;
              try { if (p.advancedData) adv = JSON.parse(p.advancedData); } catch (e) {}
              return {
                id: `post_${p.id}`,
                rawId: p.id,
                href: `/research/${p.id}`,
                title: p.title,
                type: p.Category?.name || p.type || 'Research',
                category: 'Research',
                rating: String(adv.metadata?.explorerRating || '4.9'),
                views: String(adv.metadata?.explorerViews || '12.0k'),
                date: new Date(p.createdAt).toLocaleDateString(),
                preview: stripMarkdown(p.content).substring(0, 175) + (stripMarkdown(p.content).length > 175 ? '...' : ''),
                tags: Array.isArray(adv.metadata?.topics) ? adv.metadata.topics.slice(0, 4) : [],
                status: 'Active',
                icon: Database,
                file: `research_${p.id.substring(0, 4)}.md`,
                timestamp: new Date(p.createdAt).getTime(),
              };
            });
            combinedData = [...combinedData, ...mappedPosts];
          }

          if (releasesRes && releasesRes.ok) {
            gotResponse = true;
            const releasesJson = await releasesRes.json();
            const mappedReleases = (releasesJson.data || []).filter((r: any) => r.published).map((r: any) => {
              let radv = {} as any;
              try { if (r.advancedData) radv = JSON.parse(r.advancedData); } catch (e) {}
              const dateSrc = r.publishedAt || r.createdAt;
              return {
                id: `release_${r.id}`,
                rawId: r.id,
                href: `/projects/${r.id}`,
                title: r.projectName,
                type: 'Project',
                category: 'Projects',
                rating: String(radv.explorerRating || '4.9'),
                views: String(radv.explorerViews || '15.0k'),
                date: new Date(dateSrc).toLocaleDateString(),
                preview: stripMarkdown(r.releaseNotes).substring(0, 175) + (stripMarkdown(r.releaseNotes).length > 175 ? '...' : ''),
                tags: Array.isArray(radv.techStack) ? radv.techStack.slice(0, 5) : [],
                version: r.version,
                status: 'Active',
                icon: Hexagon,
                file: `v${r.version}.sys`,
                timestamp: new Date(dateSrc).getTime(),
              };
            });
            combinedData = [...combinedData, ...mappedReleases];
          }
        }

        if (!gotResponse && combinedData.length === 0) {
          setConnectionError(true);
        }
        setRealData(combinedData);
      } catch (error) {
        console.error("Matrix Database Link Failed:", error);
        setConnectionError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMatrixData();
  }, [retryNonce]);

  useEffect(() => {
    document.body.style.overflow = exploreMode || selectedPreview ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [exploreMode, selectedPreview]);

  const bgCol = isLightMode ? 'bg-[#f8fafc]' : 'bg-[#01030a]';
  const textPrimary = isLightMode ? "text-slate-900" : "text-white";
  const textSecondary = isLightMode ? "text-slate-500" : "text-slate-400";
  const accentText = isLightMode ? "text-blue-600" : "text-cyan-400";
  const borderTheme = isLightMode ? "border-slate-200" : "border-cyan-500/20";
  const cardBg = isLightMode ? "bg-white/90 border-slate-200/90 shadow-[0_15px_35px_rgba(0,0,0,0.06)] text-slate-800" : "bg-[#020712]/90 border-cyan-500/15 shadow-[0_20px_50px_rgba(0,0,0,0.3)]";

  const filteredData = useMemo(() => {
    let result = realData;
    
    if (searchQuery) {
      result = result.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.preview.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (activeCategory !== 'All') {
      result = result.filter(item => item.category === activeCategory);
    }
    
    result = [...result].sort((a, b) => {
      if (activeSort === 'Top Rated') return (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0);
      if (activeSort === 'Most Viewed') return (parseFloat(b.views) || 0) - (parseFloat(a.views) || 0);
      return b.timestamp - a.timestamp; 
    });
    
    return result;
  }, [searchQuery, activeCategory, activeSort, realData]);

  return (
    <main className={`relative min-h-screen transition-colors duration-700 font-sans cursor-none overflow-x-hidden ${bgCol}`}>
      <CustomCursor />
      <ThemeToggle isLight={isLightMode} toggleTheme={toggleTheme} />

      <motion.div style={{ scaleX: scrollYProgress }} className={`fixed top-0 left-0 right-0 h-1 origin-left z-[100] ${isLightMode ? 'bg-blue-600 shadow-[0_0_10px_#2563eb]' : 'bg-cyan-400 shadow-[0_0_15px_#22d3ee]'}`} />

      {/* 3D CANVAS (HIGH-PERFORMANCE COMPOSITOR — NO HEAVY POST-PROCESS LAG) */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <Canvas camera={{ position: [0, 0, 12], fov: 45 }} dpr={[1, 1.25]} gl={{ powerPreference: 'high-performance', antialias: false, stencil: false }}>
          <color attach="background" args={[isLightMode ? '#f8fafc' : '#01030a']} />
          <ambientLight intensity={isLightMode ? 0.75 : 0.35} />
          <directionalLight position={[6, 12, 6]} intensity={isLightMode ? 2 : 3.5} color={isLightMode ? "#2563eb" : "#00f0ff"} />
          <Sparkles count={70} scale={25} size={1.5} speed={0.2} opacity={isLightMode ? 0.3 : 0.5} color={isLightMode ? "#3b82f6" : "#00f0ff"} />
          <DataConstellation isLight={isLightMode} exploreMode={exploreMode} />
        </Canvas>
      </div>

      <AnimatePresence>
        {exploreMode && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[999]">
            <button onClick={() => setExploreMode(false)} className="flex items-center px-8 py-4 bg-red-500/10 text-red-400 border border-red-500/40 rounded-full backdrop-blur-xl shadow-[0_0_30px_rgba(239,68,68,0.2)] hover:bg-red-500/20 hover:scale-105 transition-all cursor-pointer font-bold tracking-widest uppercase text-xs">
              <X size={18} className="mr-3" /> Terminate Explore Mode
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{ opacity: exploreMode ? 0 : 1, scale: exploreMode ? 0.98 : 1 }}
        style={{ pointerEvents: exploreMode ? "none" : "auto" }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32">
          
          <motion.div style={{ y: headerY, opacity: headerOpacity }} initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, type: "spring" }} className="mb-14 text-center md:text-left">
            <motion.button 
              whileHover={{ scale: 1.05 }} onClick={() => setExploreMode(true)}
              className={`inline-flex items-center space-x-2 mb-3 px-4 py-1.5 rounded-full border cursor-pointer transition-colors ${isLightMode ? 'bg-blue-500/10 border-blue-400/30 text-blue-600 hover:bg-blue-500/20' : 'bg-cyan-500/10 border-cyan-400/30 text-cyan-400 hover:bg-cyan-500/20'}`}
            >
              <Compass size={14} className="animate-pulse" />
              <span className="text-xs uppercase font-bold tracking-[0.25em]">Enter Spatial Explore Mode</span>
            </motion.button>
            
            <h1 className={`text-5xl md:text-6xl font-black tracking-tight mb-4 transition-colors text-balance ${textPrimary}`}>
              CSX <span className={`${accentText} font-light italic`}>Explorer</span>
            </h1>
            <p className={`text-base font-light max-w-2xl transition-colors ${textSecondary}`}>
              Query central indices. Orbit the 3D space to uncover hidden sectors. Toggle localized matrices, and trace pipeline modules.
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", delay: 0.1 }} className={`flex-grow flex items-center px-6 py-4 rounded-2xl backdrop-blur-xl border transition-all duration-300 ${isLightMode ? 'bg-white/80 border-slate-300 shadow-md focus-within:ring-4 focus-within:ring-blue-500/20' : 'bg-[#030b1c]/80 border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.05)] focus-within:border-cyan-400 focus-within:shadow-[0_0_25px_rgba(34,211,238,0.2)] focus-within:scale-[1.01]'}`}>
              <Search size={20} className={`${textSecondary} mr-4`} />
              <input type="text" placeholder="Access code pipelines, matrix models, or systems..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={`w-full bg-transparent border-none outline-none font-medium placeholder-opacity-40 tracking-wide text-sm transition-all ${textPrimary}`} />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", delay: 0.2 }} className={`flex items-center p-1.5 rounded-2xl backdrop-blur-xl border transition-all ${isLightMode ? 'bg-white/80 border-slate-300' : 'bg-[#030b1c]/80 border-cyan-500/30'}`}>
              {SORTS.map(sort => (
                <MagneticWrapper key={sort}>
                  <motion.button whileTap={{ scale: 0.95 }} onClick={() => setActiveSort(sort)} className={`relative px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 overflow-hidden group`}>
                    {activeSort === sort && <motion.div layoutId="activeSortPill" transition={{ type: "spring", stiffness: 300, damping: 20 }} className={`absolute inset-0 z-0 rounded-xl ${isLightMode ? 'bg-blue-600' : 'bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_0_15px_rgba(34,211,238,0.4)]'}`} />}
                    <span className={`relative z-10 transition-colors duration-300 ${activeSort === sort ? 'text-white' : `${textSecondary} group-hover:text-white`}`}>{sort}</span>
                  </motion.button>
                </MagneticWrapper>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", delay: 0.3 }} className="flex flex-wrap items-center gap-3 mb-16">
            <Filter size={16} className={`${textSecondary} mr-1`} />
            {CATEGORIES.map(category => {
              const count = category === 'All' ? realData.length : realData.filter(d => d.category === category).length;
              const isSelected = activeCategory === category;
              return (
                <MagneticWrapper key={category}>
                  <motion.button whileTap={{ scale: 0.96 }} onClick={() => setActiveCategory(category)} className={`px-5 py-2 rounded-xl border text-xs font-bold uppercase tracking-widest transition-colors duration-200 relative group`}>
                    <span className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-200 ${isSelected ? (isLightMode ? 'text-white' : 'text-cyan-300') : textSecondary}`}>
                      <span>{category}</span>
                      <span className={`font-mono tabular-nums text-[10px] px-1.5 py-0.5 rounded-full ${isSelected ? (isLightMode ? 'bg-white/20 text-white' : 'bg-cyan-400/20 text-cyan-200') : (isLightMode ? 'bg-slate-200 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>{count}</span>
                    </span>
                    {isSelected ? (
                      <motion.div layoutId="activeCatBorder" transition={{ type: "spring", stiffness: 320, damping: 26 }} className={`absolute inset-0 border rounded-xl z-0 ${isLightMode ? 'border-blue-600 bg-blue-600 shadow-md' : 'border-cyan-400 bg-cyan-400/10 shadow-[inset_0_0_12px_rgba(34,211,238,0.25)]'}`} />
                    ) : (
                      <div className={`absolute inset-0 border rounded-xl z-0 transition-colors duration-200 ${isLightMode ? 'border-slate-300 group-hover:border-slate-400 group-hover:bg-slate-100' : 'border-slate-800 group-hover:border-cyan-500/40 group-hover:bg-cyan-900/20'}`} />
                    )}
                  </motion.button>
                </MagneticWrapper>
              );
            })}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {isLoading ? (
                <div className="col-span-full py-24 flex flex-col items-center justify-center">
                  <Loader2 size={48} className="text-cyan-500 animate-spin mb-4" />
                  <p className={`text-sm tracking-widest font-mono animate-pulse ${textSecondary}`}>SYNCHRONIZING WITH DATA CORES...</p>
                </div>
              ) : filteredData.length > 0 ? filteredData.map((item, index) => (
                <motion.div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardSelect(item)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCardSelect(item); } }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1], delay: Math.min(index % 6, 5) * 0.03 }}
                  key={item.id}
                  className={`group relative flex flex-col p-6 rounded-2xl backdrop-blur-md border transition-colors duration-200 overflow-hidden cursor-pointer hover:border-cyan-400/50 ${cardBg}`}
                >
                  <div className={`flex items-center justify-between pb-4 mb-5 border-b ${borderTheme} opacity-80`}>
                    <div className="flex space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 block" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-500 tracking-wider flex items-center"><Code2 size={12} className="mr-1.5 text-cyan-500/70" />{item.file}</span>
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-4">
                        <div className={`p-3 rounded-xl transition-transform duration-200 group-hover:scale-105 ${isLightMode ? 'bg-blue-50 text-blue-600 border border-blue-200' : 'bg-cyan-950/40 text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]'}`}>
                          <item.icon size={22} />
                        </div>
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-black tracking-wider uppercase border truncate max-w-[170px] ${isLightMode ? 'border-slate-300 text-slate-600 bg-slate-100' : 'border-slate-800 text-cyan-300/90 bg-slate-900/70'}`}>
                          {item.type}
                        </span>
                      </div>
                      <h3 className={`text-xl font-bold mb-3 tracking-tight text-balance transition-colors group-hover:text-cyan-400 ${textPrimary}`}>{item.title}</h3>
                      <p className={`text-xs leading-relaxed text-pretty transition-colors tracking-wide ${textSecondary}`}>{item.preview}</p>
                    </div>
                    <div className="mt-8">
                      <div className={`flex items-center justify-between pt-4 border-t ${borderTheme}`}>
                        <div className="flex space-x-4">
                          <div className="flex items-center space-x-1 text-amber-500 font-mono tabular-nums">
                            <Star size={13} className="fill-current" />
                            <span className="text-xs font-black">{item.rating}</span>
                          </div>
                          <div className={`flex items-center space-x-1 font-mono tabular-nums text-[11px] ${textSecondary}`}>
                            <Eye size={12} /><span>{item.views}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`flex items-center space-x-1 font-mono tabular-nums text-[11px] ${textSecondary}`}>
                            <Clock size={12} /><span>{item.date}</span>
                          </span>
                          {viewerRole === 'guest' ? (
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border ${isLightMode ? 'bg-amber-50 border-amber-300 text-amber-700' : 'bg-amber-500/10 border-amber-500/30 text-amber-300'}`}>
                              <Lock size={10} /> Preview
                            </span>
                          ) : (
                            <ArrowUpRight size={15} className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${accentText}`} />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full py-24 text-center border border-dashed border-slate-800 rounded-3xl backdrop-blur-sm flex flex-col items-center gap-4">
                  <p className={`text-base tracking-widest font-mono ${textSecondary}`}>
                    {connectionError
                      ? '[!] CLOUD BACKEND WAKING UP OR TEMPORARILY UNREACHABLE.'
                      : '[!] MATRIX IS EMPTY. NO ACTIVE DATA PIPELINES FOUND.'}
                  </p>
                  {connectionError && (
                    <button
                      type="button"
                      onClick={() => setRetryNonce(n => n + 1)}
                      className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-black uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Retry Matrix Connection
                    </button>
                  )}
                </div>
              )}
          </div>
        </div>

        <div className="mt-36 relative z-10">
          <Footer isLight={isLightMode} currentRole={viewerRole} />
        </div>
      </motion.div>

      {/* GUEST CARD PREVIEW MODAL (SAFE PREVIEW ONLY — BLOCKS FULL RESEARCH/PROJECT WINDOWS) */}
      <AnimatePresence>
        {selectedPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPreview(null)}
            className="fixed inset-0 z-[500] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 pointer-events-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="preview-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-2xl rounded-3xl border p-6 sm:p-8 shadow-2xl overflow-hidden ${
                isLightMode
                  ? 'bg-white border-slate-200 text-slate-900'
                  : 'bg-[#030b1a] border-cyan-500/30 text-white shadow-[0_0_60px_rgba(34,211,238,0.18)]'
              }`}
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-700/30">
                <div className="flex items-center gap-2.5">
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                    isLightMode ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                  }`}>
                    {selectedPreview.category} // {selectedPreview.type}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{selectedPreview.file}</span>
                </div>
                <button
                  type="button"
                  aria-label="Close card preview"
                  onClick={() => setSelectedPreview(null)}
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    isLightMode ? 'border-slate-200 text-slate-600 hover:bg-slate-100' : 'border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <X size={16} />
                </button>
              </div>

              <h2 id="preview-modal-title" className={`text-2xl sm:text-3xl font-black tracking-tight mb-4 text-balance ${textPrimary}`}>
                {selectedPreview.title}
              </h2>

              <div className="flex flex-wrap items-center gap-4 mb-6 font-mono text-xs tabular-nums">
                <span className="flex items-center gap-1.5 text-amber-500 font-bold">
                  <Star size={14} className="fill-current" /> {selectedPreview.rating}
                </span>
                <span className={`flex items-center gap-1.5 ${textSecondary}`}>
                  <Eye size={14} /> {selectedPreview.views} views
                </span>
                <span className={`flex items-center gap-1.5 ${textSecondary}`}>
                  <Clock size={14} /> {selectedPreview.date}
                </span>
              </div>

              <div className={`p-5 rounded-2xl border mb-6 ${
                isLightMode ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-black/40 border-white/10 text-slate-300'
              }`}>
                <p className="text-[10px] font-mono uppercase tracking-widest text-cyan-500 font-bold mb-2">
                  Card Preview Excerpt
                </p>
                <p className="text-sm leading-relaxed text-pretty">
                  {selectedPreview.preview}
                </p>
              </div>

              {Array.isArray(selectedPreview.tags) && selectedPreview.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedPreview.tags.map((tag: string, i: number) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider border ${
                        isLightMode ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-cyan-950/30 border-cyan-500/20 text-cyan-300'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className={`p-4 rounded-2xl border mb-6 flex items-start gap-3 ${
                isLightMode ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-amber-950/25 border-amber-500/30 text-amber-200'
              }`}>
                <ShieldAlert size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="font-mono font-black uppercase tracking-wider text-amber-500 mb-1">
                    Guest Preview Mode — Full Window Restricted
                  </p>
                  <p className="opacity-90">
                    Guest sessions can only inspect card previews. Authenticate at the Gateway to unlock the full{' '}
                    {selectedPreview.category === 'Projects' ? 'Project Architecture IDE, source links & changelogs' : 'Research Paper, methodology, figures & PDF export'}.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPreview(null)}
                  className={`w-full sm:w-auto px-5 py-3 rounded-xl border text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                    isLightMode ? 'border-slate-300 text-slate-700 hover:bg-slate-100' : 'border-white/15 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  Close Preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedPreview.href || '/';
                    setSelectedPreview(null);
                    router.push(`/auth?redirect=${encodeURIComponent(target)}&reason=auth_required`);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(34,211,238,0.3)] transition-all cursor-pointer"
                >
                  <KeyRound size={15} />
                  <span>Authenticate to Unlock Window</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div animate={{ opacity: exploreMode ? 0 : 1, pointerEvents: exploreMode ? "none" : "auto" }}>
        <BottomNav currentRole={viewerRole} />
      </motion.div>
    </main>
  );
}