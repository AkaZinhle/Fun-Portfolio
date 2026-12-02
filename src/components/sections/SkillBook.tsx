import React, { useState, useEffect, useRef } from 'react';
import { ThinkingOrb } from '../effects/ThinkingOrb';
import { Award, Briefcase, GraduationCap, Sparkles, Layers, Cpu, Database, Code2 } from 'lucide-react';
import { assetUrl } from '../../utils/assetUrl';

export type BookTab = 'skills' | 'experience' | 'education';

interface RetroWindowsCardProps {
  title: string;
  items: string[];
}

export const RetroWindowsCard: React.FC<RetroWindowsCardProps> = ({ title, items }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 104;
    const H = 114;
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);

    const px = (x: number, y: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); };
    const rect = (x: number, y: number, w: number, h: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };

    const C_BASE = '#C1DAEC';
    const C_LIGHT = '#ECEBE4';
    const C_SHADOW = '#7A9FC6';
    const C_NAVY = '#162E6E';
    const C_STEEL = '#46699C';
    const C_TRACK = '#80A3C9';
    const C_WHITE = '#FFFFFF';

    function bevelBox(x: number, y: number, w: number, h: number) {
      rect(x, y, w, h, C_BASE);
      rect(x, y, w - 1, 1, C_LIGHT);
      rect(x, y, 1, h - 1, C_LIGHT);
      rect(x + w - 1, y, 1, h, C_SHADOW);
      rect(x, y + h - 1, w, 1, C_SHADOW);
    }

    // 1. Outer Window Bevel (0..W-1 x 0..H-1)
    rect(1, 1, W - 2, H - 2, C_BASE);
    rect(0, 0, W - 1, 1, C_LIGHT);
    rect(0, 0, 1, H - 1, C_LIGHT);
    rect(W - 1, 0, 1, H, C_SHADOW);
    rect(0, H - 1, W, 1, C_SHADOW);

    // 2. Top-Right Window Control Buttons (7x7 at y=3..9)
    // Maximize / Restore (x=W-32..W-26)
    bevelBox(W - 32, 3, 7, 7);
    rect(W - 30, 5, 3, 3, C_NAVY);
    px(W - 29, 6, C_BASE);

    // Minimize (x=W-22..W-16)
    bevelBox(W - 22, 3, 7, 7);
    rect(W - 20, 6, 3, 1, C_NAVY);

    // Close X (x=W-12..W-6)
    bevelBox(W - 12, 3, 7, 7);
    px(W - 10, 5, C_NAVY); px(W - 8, 5, C_NAVY);
    px(W - 9, 6, C_NAVY);
    px(W - 10, 7, C_NAVY); px(W - 8, 7, C_NAVY);

    // 3. Recessed Content & Scrollbar Outer Frame (x=4..W-5, y=12..H-5)
    rect(4, 12, W - 9, 1, C_SHADOW);
    rect(4, 13, W - 16, 1, C_STEEL);
    px(4, 14, C_STEEL);
    rect(4, 15, 1, H - 20, C_SHADOW);
    rect(W - 5, 12, 1, H - 16, C_STEEL);
    rect(4, H - 5, W - 8, 1, C_SHADOW);

    // White content viewport (x=5..W-13, y=14..H-6)
    rect(5, 14, W - 17, H - 19, C_WHITE);

    // 4. Vertical Scrollbar on Right Side (x=W-12..W-6, y=13..H-6)
    rect(W - 12, 13, 7, H - 18, C_TRACK);

    // Top Scroll Up Button (x=W-12..W-6, y=13..19)
    bevelBox(W - 12, 13, 7, 7);
    rect(W - 12, 19, 7, 1, C_STEEL);
    px(W - 9, 15, C_NAVY);
    px(W - 10, 16, C_NAVY);
    px(W - 8, 16, C_NAVY);

    // Scrollbar Thumb (x=W-12..W-6, y=20..thumbBottom, 7xthumbH)
    const thumbH = Math.max(14, Math.round((H - 34) * 0.32));
    bevelBox(W - 12, 20, 7, thumbH);
    rect(W - 12, 20 + thumbH, 7, 1, C_STEEL);

    // Bottom Scroll Down Button (x=W-12..W-6, y=H-12..H-6)
    bevelBox(W - 12, H - 12, 7, 7);
    px(W - 10, H - 10, C_NAVY);
    px(W - 8, H - 10, C_NAVY);
    px(W - 9, H - 9, C_NAVY);
  }, []);

  return (
    <div className="relative w-full aspect-[104/114] overflow-hidden select-none shadow-sm">
      <canvas
        ref={canvasRef}
        width={104}
        height={114}
        className="absolute inset-0 w-full h-full block pointer-events-none"
        style={{ imageRendering: 'pixelated' }}
      />
      {/* Title bar text */}
      <div
        className="absolute pointer-events-none font-mono font-bold text-[#162E6E] truncate select-none leading-none tracking-tight"
        style={{
          top: '3.5%',
          left: '5%',
          width: '63%',
          fontSize: 'clamp(10px, 1.2vw, 13px)',
        }}
      >
        {title}
      </div>

      {/* Recessed white content viewport */}
      <div
        className="absolute pointer-events-auto flex flex-col justify-evenly font-mono font-bold text-[#162E6E] overflow-hidden"
        style={{
          top: '13%',
          left: '6%',
          width: '78%',
          height: '81%',
          padding: '2px 3px',
          fontSize: 'clamp(9.5px, 1.2vw, 12.5px)',
          lineHeight: '1.25',
        }}
      >
        {items.map((it, idx) => (
          <p key={idx} className="m-0 truncate" title={it}>
            • {it}
          </p>
        ))}
      </div>
    </div>
  );
};

export const SkillBook: React.FC = () => {
  const [activeTab, setActiveTab] = useState<BookTab>('skills');
  const [mobilePage, setMobilePage] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState<{ name: string; level: string; desc: string } | null>(null);

  const bookCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const skillsTabCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const expTabCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const eduTabCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 30 Inventory Skills for the 5x6 Grid
  const inventorySlots = [
    // Row 1
    { name: 'Python', icon: assetUrl('assets/images/PythonLogo.png'), level: 'Expert (7 Yrs)', desc: 'FastAPI, PyTorch, OpenCV, Mistral fine-tuning' },
    { name: 'JavaScript', icon: assetUrl('assets/images/JSLogo.png'), level: 'Expert (6 Yrs)', desc: 'ESNext, Canvas 2D/WebGL, reactive web applications' },
    { name: 'HTML5', icon: assetUrl('assets/images/HTMLLogo.png'), level: 'Expert (7 Yrs)', desc: 'Semantic structure, Canvas, Audio, Web APIs' },
    { name: 'CSS3', icon: assetUrl('assets/images/CSSLogo.png'), level: 'Expert (7 Yrs)', desc: 'Tailwind CSS, 3D Transforms, PBR Holo Shaders' },
    { name: 'TypeScript', placeholder: 'TS', level: 'Expert (4 Yrs)', desc: 'Type-safe React 19, strict contracts & schemas' },
    // Row 2
    { name: 'C++', placeholder: 'C++', level: 'Advanced (3 Yrs)', desc: 'Systems programming, DSA, memory optimization' },
    { name: 'Java', placeholder: 'JV', level: 'Advanced (4 Yrs)', desc: 'Oracle Certified, OOP architectures, GotGame instruction' },
    { name: 'C#', placeholder: 'C#', level: 'Proficient (2 Yrs)', desc: 'Object-oriented programming, data structures' },
    { name: 'FastAPI', placeholder: 'FA', level: 'Expert', desc: 'Asynchronous REST APIs, SSE streaming, Pydantic v2' },
    { name: 'Flask', placeholder: 'FL', level: 'Expert', desc: 'Thread-safe REST services & OpenCV video streaming' },
    // Row 3
    { name: 'PyTorch', placeholder: 'PT', level: 'Advanced', desc: 'Deep learning models, CUDA training & optimization' },
    { name: 'TensorFlow', placeholder: 'TF', level: 'Advanced', desc: 'Sequential Keras CNN models & GTSRB evaluation' },
    { name: 'YOLOv8', placeholder: 'Y8', level: 'Expert', desc: 'Sub-millimeter PCB defect detection, OpenCV pipelines' },
    { name: 'YOLOv3', placeholder: 'Y3', level: 'Advanced', desc: 'Darknet edge video feed detection & NMS filtering' },
    { name: 'OpenCV', placeholder: 'CV', level: 'Expert', desc: 'Real-time frame filters, RTSP processing, image arrays' },
    // Row 4
    { name: 'MCP Protocol', placeholder: 'MCP', level: 'Expert', desc: 'Model Context Protocol schema-aware DB tools' },
    { name: 'Google AP2', placeholder: 'AP2', level: 'Advanced', desc: 'Agent Payments Protocol verifiable purchase mandates' },
    { name: 'Dify.ai', placeholder: 'DF', level: 'Expert', desc: 'ReAct agent orchestration, vector RAG pipelines' },
    { name: 'Agentic RAG', placeholder: 'RAG', level: 'Expert', desc: 'Decoupled retrieval & policy document synthesis' },
    { name: 'SSE Streaming', placeholder: 'SSE', level: 'Expert', desc: 'Server-Sent Events streaming client with retry backoff' },
    // Row 5
    { name: 'MongoDB', placeholder: 'MDB', level: 'Advanced', desc: 'Atlas clusters, JSON schema validation, audit logs' },
    { name: 'SQLite', placeholder: 'SQL', level: 'Expert', desc: 'Thread-safe concurrent inspection session logging' },
    { name: 'Docker', placeholder: 'DK', level: 'Advanced', desc: 'Containerized ML inference, microservice architecture' },
    { name: 'AWS Cloud', placeholder: 'AWS', level: 'Certified', desc: 'AWS Certified Cloud Practitioner, EC2, S3, IAM' },
    { name: 'Custom Hardware', placeholder: 'HW', level: '5 Builds', desc: 'High-performance AI workstation rigs & thermals' },
    // Row 6
    { name: 'Mistral 7B', placeholder: 'M7B', level: 'Advanced', desc: 'Local parameter-efficient LLM fine-tuning via QLoRA' },
    { name: 'Unsloth AI', placeholder: 'UN', level: 'Advanced', desc: 'Fast Mistral 7B 4-bit QLoRA fine-tuning' },
    { name: 'Next.js 16', placeholder: 'N16', level: 'Expert', desc: 'React 19, server components, command center UI' },
    { name: 'React 19', placeholder: 'R19', level: 'Expert', desc: 'Modern reactive state, optimistic updates, canvas UI' },
    { name: 'Git & GitHub', placeholder: 'GIT', level: 'Expert', desc: 'CI/CD workflows, open source, telemetry hooks' },
  ];

  useEffect(() => {
    setMobilePage(0);
  }, [activeTab]);

  // 1. Draw Open Book Pixel Art Canvas (160x100) exactly per user spec
  useEffect(() => {
    const canvas = bookCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 160, 100);

    const px = (x: number, y: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); };
    const rect = (x: number, y: number, w: number, h: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };

    // 1. Organic rounded leather cover (Warm Dark Earthy Palette)
    rect(5, 14, 150, 83, '#50406C');
    rect(4, 15, 152, 81, '#50406C');
    rect(3, 17, 154, 77, '#50406C');
    rect(6, 14, 148, 1, '#69578A');
    rect(5, 96, 150, 1, '#3E3056');
    rect(73, 96, 14, 2, '#50406C');
    rect(74, 98, 12, 1, '#3E3056');

    // 2. Arched parchment pages with layered page-stack contours
    const halfWidth = 74;
    for (let i = 0; i < halfWidth; i++) {
      const t = i / (halfWidth - 1);
      const topArch = Math.round(Math.sin(Math.pow(t, 0.85) * Math.PI) * 3.2);
      const topY = 13 - topArch;
      const bottomCurve = t < 0.06 ? 1 : (t > 0.88 ? Math.round(((t - 0.88) / 0.12) * 2) : 0);
      const bottomY = 93 + bottomCurve;
      const leftX = 6 + i;
      const rightX = 153 - i;

      for (let y = topY; y <= bottomY; y++) {
        const c = y === topY ? '#FAE1A8' : (y === bottomY ? '#DFB368' : '#F3D08B');
        px(leftX, y, c);
        px(rightX, y, c);
      }
      px(leftX, bottomY + 1, '#C89448');
      px(rightX, bottomY + 1, '#C89448');
      if (i >= 1 && i <= halfWidth - 3) {
        px(leftX, bottomY + 2, '#DFB368');
        px(rightX, bottomY + 2, '#DFB368');
      }
    }
    for (let y = 15; y <= 93; y++) {
      px(5, y, '#C89448'); px(6, y, '#DFB368');
      px(153, y, '#DFB368'); px(154, y, '#C89448');
    }

    // 3. Straight, centered vertical spine (x = 79..80)
    rect(75, 13, 2, 83, '#DFB268');
    rect(77, 13, 2, 83, '#C89448');
    rect(79, 13, 2, 83, '#F7DC9B');
    rect(81, 13, 2, 83, '#C89448');
    rect(83, 13, 2, 83, '#DFB268');
    rect(78, 13, 4, 1, '#C89448');
    rect(79, 13, 2, 1, '#F7DC9B');

    // 4. Centered 5x6 left inventory slots (x: 10..71, y: 16..90) for skills tab
    if (activeTab === 'skills') {
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 5; c++) {
          const x = 10 + c * 13;
          const y = 16 + r * 13;
          rect(x, y, 10, 10, '#C89448');
          rect(x + 1, y + 1, 8, 8, '#DFB268');
          px(x, y, '#F3D08B');
          px(x + 9, y, '#F3D08B');
          px(x, y + 9, '#F3D08B');
          px(x + 9, y + 9, '#F3D08B');
        }
      }
    }
  }, [activeTab]);

  // 2. Draw Bookmark Tab Sprites (34x68)
  useEffect(() => {
    // Skills Tab
    const sCanvas = skillsTabCanvasRef.current;
    if (sCanvas) {
      const sCtx = sCanvas.getContext('2d');
      if (sCtx) {
        sCtx.imageSmoothingEnabled = false;
        sCtx.clearRect(0, 0, 34, 68);
        const px = (x: number, y: number, c: string) => { sCtx.fillStyle = c; sCtx.fillRect(x, y, 1, 1); };
        const rect = (x: number, y: number, w: number, h: number, c: string) => { sCtx.fillStyle = c; sCtx.fillRect(x, y, w, h); };
        const MAIN = '#C47D22', HIGHLIGHT = '#D99336', INK = '#A66316';

        rect(2, 0, 30, 1, HIGHLIGHT); rect(1, 1, 32, 1, HIGHLIGHT); rect(0, 2, 34, 66, MAIN);
        rect(0, 2, 1, 66, HIGHLIGHT); rect(33, 2, 1, 66, HIGHLIGHT);
        px(1, 1, INK); px(32, 1, INK);

        const scroll = [
          '###########....', '############...', '##..########...', '##...#######...',
          '.....##..###...', '.....#######...', '.....##..###...', '.....#######...',
          '.....##..###...', '.....#######...', '.....##########', '.....##########',
          '......########.', '.......######..'
        ];
        scroll.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '#') px(9 + c, 5 + r, INK); }));
      }
    }

    // Experience Tab
    const eCanvas = expTabCanvasRef.current;
    if (eCanvas) {
      const eCtx = eCanvas.getContext('2d');
      if (eCtx) {
        eCtx.imageSmoothingEnabled = false;
        eCtx.clearRect(0, 0, 34, 68);
        const px = (x: number, y: number, c: string) => { eCtx.fillStyle = c; eCtx.fillRect(x, y, 1, 1); };
        const rect = (x: number, y: number, w: number, h: number, c: string) => { eCtx.fillStyle = c; eCtx.fillRect(x, y, w, h); };
        const MAIN = '#C47D22', HIGHLIGHT = '#D99336', INK = '#A66316';

        rect(2, 0, 30, 1, HIGHLIGHT); rect(1, 1, 32, 1, HIGHLIGHT); rect(0, 2, 34, 66, MAIN);
        rect(0, 2, 1, 66, HIGHLIGHT); rect(33, 2, 1, 66, HIGHLIGHT);
        px(1, 1, INK); px(32, 1, INK);

        const briefcase = [
          '.....######.....', '....########....', '....##....##....', '.##############.',
          '################', '################', '######....######', '######.##.######',
          '......####......', '################', '################', '################', '################'
        ];
        briefcase.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '#') px(9 + c, 5 + r, INK); }));
      }
    }

    // Education Tab
    const edCanvas = eduTabCanvasRef.current;
    if (edCanvas) {
      const edCtx = edCanvas.getContext('2d');
      if (edCtx) {
        edCtx.imageSmoothingEnabled = false;
        edCtx.clearRect(0, 0, 34, 68);
        const px = (x: number, y: number, c: string) => { edCtx.fillStyle = c; edCtx.fillRect(x, y, 1, 1); };
        const rect = (x: number, y: number, w: number, h: number, c: string) => { edCtx.fillStyle = c; edCtx.fillRect(x, y, w, h); };
        const MAIN = '#C67D22', TOP_HI = '#E09636', RIGHT_HI = '#D88D2E', OUTLINE = '#A86416', INK = '#915210';

        rect(1, 0, 32, 1, TOP_HI); rect(0, 1, 34, 1, TOP_HI); rect(0, 2, 34, 66, MAIN);
        rect(0, 2, 1, 66, OUTLINE); rect(33, 2, 1, 66, RIGHT_HI);
        px(1, 0, OUTLINE); px(32, 0, OUTLINE);

        const mortarboard = [
          '..........##..........', '........######........', '......##########......',
          '....##############....', '..##################..', '######################',
          '..##################..', '....###.######.###....', '....##..######..##....',
          '....#...######...#....', '...#....######........', '...#.....####.........',
          '..##..................', '..##..................', '.#..#.................'
        ];
        mortarboard.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '#') px(6 + c, 5 + r, INK); }));
        rect(8, 17, 2, 2, INK);
      }
    }
  }, []);

  const mobilePageLabels = activeTab === 'skills'
    ? ['Inventory', 'Systems']
    : activeTab === 'experience'
      ? ['Asrix BHD', 'Teaching']
      : ['Degree', 'Credentials'];

  return (
    <section id="capabilities" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Section Header */}
      <div className="space-y-4 max-w-3xl p-5 sm:p-6 bg-[#272343]/88 border-2 border-[#4a4378] backdrop-blur-md pixel-corners shadow-xl">
        <div className="flex items-center gap-2.5">
          <span className="font-pixel text-xs sm:text-sm px-3.5 py-1.5 bg-[#ff9a3c]/20 text-[#ff9a3c] border border-[#ff9a3c]/50 uppercase tracking-widest font-bold pixel-corners-sm">
            The Living Codex
          </span>
          <div className="h-[2px] w-16 bg-[#ff9a3c]/40" />
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#fbf1d4] font-display text-opaque-heading">
          Skills, Experience & Education
        </h2>

        <p className="text-sm sm:text-base text-[#faf8f5] leading-relaxed font-mono text-glass-clarity">
          Click the bookmark tags to change sections
        </p>
      </div>

      {/* THE BOOK & SLIDING BOOKMARK TABS WRAPPER */}
      <div className="relative isolate max-w-5xl mx-auto pt-6">
        
        {/* SLIDING BOOKMARK TABS (Lowered slightly with half slide-up height delta) */}
        <div className="absolute -top-8 sm:-top-10 left-0 sm:left-16 flex items-end gap-px sm:gap-6 z-10 pointer-events-auto">
          
          {/* TAB 1: SKILLS */}
          <button
            onClick={() => setActiveTab('skills')}
            aria-label="Skills"
            aria-pressed={activeTab === 'skills'}
            className={`
              relative h-[11rem] sm:h-[13rem] overflow-visible transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer group focus:outline-none pointer-events-auto
              ${activeTab === 'skills' ? 'translate-y-1 sm:translate-y-2 shadow-[0_0_20px_rgba(255,154,60,0.6)]' : 'translate-y-8 sm:translate-y-10 hover:translate-y-5 opacity-90 hover:opacity-100'}
            `}
            title="Skills Inventory Tab"
          >
            <canvas
              ref={skillsTabCanvasRef}
              width={34}
              height={68}
              className="w-[5.5rem] sm:w-[6.5rem] h-auto image-pixelated block"
              style={{ imageRendering: 'pixelated' }}
            />
            <span
              className="absolute top-[26%] left-1/2 z-10 w-[96%] -translate-x-1/2 text-center whitespace-nowrap font-pixel text-[18px] sm:text-[20px] font-bold uppercase !tracking-[1.5px] sm:!tracking-[1.8px] text-[#905210] pointer-events-none"
            >
              Skills
            </span>
            {activeTab === 'skills' && (
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#ff9a3c] shadow-[0_0_8px_#ff9a3c]" />
            )}
          </button>

          {/* TAB 2: EXPERIENCE */}
          <button
            onClick={() => setActiveTab('experience')}
            aria-label="Experience"
            aria-pressed={activeTab === 'experience'}
            className={`
              relative h-[11rem] sm:h-[13rem] overflow-visible transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer group focus:outline-none pointer-events-auto
              ${activeTab === 'experience' ? 'translate-y-1 sm:translate-y-2 shadow-[0_0_20px_rgba(255,154,60,0.6)]' : 'translate-y-8 sm:translate-y-10 hover:translate-y-5 opacity-90 hover:opacity-100'}
            `}
            title="Work Experience Tab"
          >
            <canvas
              ref={expTabCanvasRef}
              width={34}
              height={68}
              className="w-[5.5rem] sm:w-[6.5rem] h-auto image-pixelated block"
              style={{ imageRendering: 'pixelated' }}
            />
            <span
              className="absolute top-[26%] left-1/2 z-10 w-[96%] -translate-x-1/2 text-center whitespace-nowrap font-pixel text-[18px] sm:text-[20px] font-bold uppercase !tracking-[1.5px] sm:!tracking-[1.8px] text-[#905210] pointer-events-none"
            >
              Experience
            </span>
            {activeTab === 'experience' && (
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#ff9a3c] shadow-[0_0_8px_#ff9a3c]" />
            )}
          </button>

          {/* TAB 3: EDUCATION */}
          <button
            onClick={() => setActiveTab('education')}
            aria-label="Education"
            aria-pressed={activeTab === 'education'}
            className={`
              relative h-[11rem] sm:h-[13rem] overflow-visible transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer group focus:outline-none pointer-events-auto
              ${activeTab === 'education' ? 'translate-y-1 sm:translate-y-2 shadow-[0_0_20px_rgba(255,154,60,0.6)]' : 'translate-y-8 sm:translate-y-10 hover:translate-y-5 opacity-90 hover:opacity-100'}
            `}
            title="Education & Certifications Tab"
          >
            <canvas
              ref={eduTabCanvasRef}
              width={34}
              height={68}
              className="w-[5.5rem] sm:w-[6.5rem] h-auto image-pixelated block"
              style={{ imageRendering: 'pixelated' }}
            />
            <span
              className="absolute top-[26%] left-1/2 z-10 w-[96%] -translate-x-1/2 text-center whitespace-nowrap font-pixel text-[18px] sm:text-[20px] font-bold uppercase !tracking-[1.5px] sm:!tracking-[1.8px] text-[#905210] pointer-events-none"
            >
              Education
            </span>
            {activeTab === 'education' && (
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#ff9a3c] shadow-[0_0_8px_#ff9a3c]" />
            )}
          </button>

        </div>

        <div className="sm:hidden relative z-20 mt-16 min-h-[560px] border-[8px] border-[#C89448] bg-[#F3D08B] p-3 shadow-2xl pixel-corners">
          <div className="flex justify-center gap-2 border-b-2 border-[#C89448] pb-3">
            {mobilePageLabels.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setMobilePage(idx)}
                aria-pressed={mobilePage === idx}
                className={`px-3 py-1.5 border-2 font-pixel text-xs font-bold uppercase tracking-wide pixel-corners-sm ${
                  mobilePage === idx
                    ? 'border-[#905210] bg-[#905210] text-[#FAF2DE]'
                    : 'border-[#C89448] bg-[#DFB368]/50 text-[#3b3628]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === 'skills' && mobilePage === 0 && (
            <div className="pt-4">
              <div className="grid grid-cols-5 gap-2">
                {inventorySlots.map((slot, idx) => (
                  <button
                    key={slot.name}
                    type="button"
                    onMouseEnter={() => setHoveredSlot(slot)}
                    onMouseLeave={() => setHoveredSlot(null)}
                    onFocus={() => setHoveredSlot(slot)}
                    onBlur={() => setHoveredSlot(null)}
                    aria-label={`${slot.name}: ${slot.desc} (${slot.level})`}
                    aria-describedby={`mobile-skill-tooltip-${idx}`}
                    className="group relative aspect-square min-w-0 border-2 border-[#C89448] bg-[#DFB368]/60 p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#905210]"
                  >
                    {slot.icon ? (
                      <img src={slot.icon} alt="" className="h-full w-full object-contain" />
                    ) : (
                      <span className="font-display text-xs font-bold text-[#3b3628]">{slot.placeholder}</span>
                    )}
                    <span className="absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-[#905210] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="absolute right-0 top-0 h-2 w-2 border-r-2 border-t-2 border-[#905210] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-[#905210] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-[#905210] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span
                      id={`mobile-skill-tooltip-${idx}`}
                      role="tooltip"
                      className="absolute bottom-full left-1/2 z-50 mb-1 -translate-x-1/2 whitespace-nowrap border-2 border-[#5b2a7b] bg-[#160c34] px-2 py-1 font-pixel text-[10px] leading-none tracking-wide text-[#21ecff] shadow-[0_2px_8px_rgba(22,12,52,0.8)] pixel-corners-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none"
                    >
                      {slot.name}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-3 min-h-14 border-t border-[#C89448] pt-2 text-xs leading-relaxed text-[#3b3628]">
                {hoveredSlot ? (
                  <>
                    <strong className="text-[#905210]">{hoveredSlot.name}</strong>
                    {' — '}{hoveredSlot.desc} ({hoveredSlot.level})
                  </>
                ) : (
                  <span className="text-[#756f45]">Select a skill to view its experience.</span>
                )}
              </div>
            </div>
          )}

          {activeTab === 'skills' && mobilePage === 1 && (
            <div className="grid grid-cols-2 gap-3 pt-4">
              {[
                { title: 'AI_VISION.EXE', items: ['YOLOv8 Sub-mm AOI', 'Ollama Vision (Llava)', 'Mistral 7B QLoRA', 'PyTorch & OpenCV', 'CNN GTSRB (43 Cls)'] },
                { title: 'AGENT_PROTO.EXE', items: ['Model Context (MCP)', 'Google AP2 Mandates', 'ReAct Multi-Tool (5-Iter)', 'Decoupled Agentic RAG', 'Typed SSE Streaming'] },
                { title: 'BACKEND.EXE', items: ['FastAPI & Flask APIs', 'Next.js 16 & React 19', 'TypeScript & ESNext', 'C++, Java, C# Core', 'Tailwind CSS & Canvas'] },
                { title: 'DATA_INFRA.EXE', items: ['MongoDB Atlas Schema', 'Thread-Safe SQLite', 'AWS Cloud Pract.', '5 AI PC Builds', 'OpenPyXL & ReportLab'] },
              ].map(system => (
                <div key={system.title} className="min-w-0 border-2 border-[#46699C] bg-white/90 p-2 shadow-sm">
                  <h3 className="truncate bg-[#162E6E] px-1.5 py-1 font-mono text-[9px] font-bold text-white">
                    {system.title}
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 break-words pl-3 text-[10px] leading-snug text-[#162E6E]">
                    {system.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-4 pt-4 text-sm leading-relaxed text-[#474329]">
              <div>
                <span className="rounded bg-[#C89448] px-2 py-1 text-xs font-bold uppercase tracking-wider text-[#FAF2DE]">
                  {mobilePage === 0 ? 'Industry Placement' : 'Teaching & Instruction'}
                </span>
                <h3 className="text-2xl font-bold font-display text-ink-shadow">
                  {mobilePage === 0 ? 'Asrix BHD' : 'GotGame / WeCode (Nokia)'}
                </h3>
                <div className="my-1 h-[2px] bg-[#C89448]" />
                <p className="text-xs font-bold text-[#756f45]">
                  {mobilePage === 0 ? 'AI Engineering WBL • Sept 2025 – June 2026' : 'Assistant Coding Teacher • 2019'}
                </p>
              </div>
              {mobilePage === 0 ? (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Engineered sequential computer vision detection pipelines using YOLO architectures for real-time video feeds.</li>
                  <li>Fine-tuned open-source local LLM (Mistral 7B) on custom HuggingFace datasets for structured telemetry extraction.</li>
                  <li>Partnered with engineering teams to bridge model inference loops with high-availability production APIs.</li>
                </ul>
              ) : (
                <ul className="list-disc space-y-2 pl-5">
                  <li>Translated complex engineering logic, data structures, and algorithms into accessible workshop modules.</li>
                  <li>Conducted live debugging and refactored student implementations across Java and Python.</li>
                  <li>Mentored attendees in clean code architecture and test-driven development.</li>
                </ul>
              )}
              <div className="flex flex-wrap gap-2 border-t border-[#C89448] pt-3">
                {(mobilePage === 0 ? ['YOLOv8', 'Mistral 7B', 'Unsloth', 'OpenCV', 'FastAPI'] : ['Java', 'Python', 'Data Structures', 'OOP', 'Live Debugging']).map(tag => (
                  <span key={tag} className="bg-[#DFB368]/50 px-2 py-1 text-xs font-bold text-[#3b3628] pixel-corners-sm">{tag}</span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'education' && mobilePage === 0 && (
            <div className="space-y-4 pt-4 text-sm text-[#3b3628]">
              <div>
                <span className="bg-[#C89448] px-2 py-1 text-xs font-bold uppercase tracking-wider text-[#FAF2DE]">Dual Award Degree</span>
                <h3 className="text-2xl font-bold font-display text-ink-shadow">Taylor's & UWE Bristol</h3>
                <div className="my-1 h-[2px] bg-[#C89448]" />
                <p className="text-xs font-bold text-[#756f45]">BSc (Hons) Computer Science — AI Specialisation (Sept 2023 – June 2026)</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-[#C89448] bg-[#DFB368]/40 p-3 pixel-corners-sm">
                  <div className="text-xs text-[#756f45]">Standing</div>
                  <div className="text-xl font-bold">CGPA 3.49</div>
                </div>
                <div className="border border-[#C89448] bg-[#DFB368]/40 p-3 pixel-corners-sm">
                  <div className="text-xs text-[#756f45]">Honours</div>
                  <div className="text-sm font-bold">Dean's List 2025</div>
                </div>
              </div>
              <div className="border border-[#C89448] bg-[#DFB368]/40 p-3 text-xs pixel-corners-sm">
                <strong>Leadership:</strong> Founding Treasurer, African Society (Oct 2024 – Ongoing)
              </div>
            </div>
          )}

          {activeTab === 'education' && mobilePage === 1 && (
            <div className="space-y-2 pt-4 text-xs font-semibold text-[#3b3628]">
              <h3 className="border-b-2 border-[#C89448] pb-2 text-xl font-bold font-display text-ink-shadow">Certified Credentials & Diplomas</h3>
              {[
                ['CS50 Introduction to AI with Python', 'Harvard University / edX (2024)'],
                ['AWS Certified Cloud Practitioner', 'Amazon Web Services (2024)'],
                ['Oracle Java Foundations Certified', 'Oracle Corporation (2023)'],
                ['Salesforce Certified Trailblazer', 'Salesforce (2023)'],
              ].map(([title, issuer]) => (
                <div key={title} className="flex items-center justify-between gap-2 border border-[#C89448] bg-[#DFB368]/40 p-2 pixel-corners-sm">
                  <div>
                    <div className="font-bold">{title}</div>
                    <div className="text-xs text-[#756f45]">{issuer}</div>
                  </div>
                  <Award className="h-4 w-4 shrink-0 text-[#756f45]" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MAIN OPEN BOOK CANVAS CONTAINER */}
        <div className="relative z-20 hidden w-full overflow-visible shadow-2xl pointer-events-none sm:block">
          <canvas
            ref={bookCanvasRef}
            width={160}
            height={100}
            className="w-full h-auto block image-pixelated select-none pointer-events-none"
            style={{ imageRendering: 'pixelated' }}
          />

          {/* INTERACTIVE PAGE CONTENT (Inked directly on the parchment) */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            
            {/* ========================================================= */}
            {/* TAB 1: SKILLS OVERLAY (Left 5x6 Grid, Right 4 Windows)    */}
            {/* ========================================================= */}
            {activeTab === 'skills' && (
              <div className="w-full h-full relative pointer-events-none">
                
                {/* Left Page: Full 5x6 (30 Slots) Interactive Grid Mathematically Aligned to Canvas Slots */}
                <div
                  className="absolute pointer-events-auto"
                  style={{
                    left: '6.25%',
                    top: '16%',
                    width: '38.75%',
                    height: '75%',
                  }}
                >
                  <div className="relative w-full h-full">
                    {inventorySlots.map((slot, idx) => {
                      const r = Math.floor(idx / 5);
                      const c = idx % 5;
                      return (
                        <button
                          type="button"
                          key={idx}
                          onMouseEnter={() => setHoveredSlot(slot)}
                          onMouseLeave={() => setHoveredSlot(null)}
                          onFocus={() => setHoveredSlot(slot)}
                          onBlur={() => setHoveredSlot(null)}
                          aria-label={`${slot.name}: ${slot.desc} (${slot.level})`}
                          aria-describedby={`skill-tooltip-${idx}`}
                          style={{
                            position: 'absolute',
                            left: `${(c * 13 / 62) * 100}%`,
                            top: `${(r * 13 / 75) * 100}%`,
                            width: `${(10 / 62) * 100}%`,
                            height: `${(10 / 75) * 100}%`,
                          }}
                          className="group relative overflow-visible rounded-none bg-[#272343]/55 border border-[#4a4378]/60 transition-colors flex items-center justify-center cursor-pointer p-0.5 sm:p-1 shadow-sm hover:z-40 focus-visible:z-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8fc3e8]"
                        >
                          {slot.icon ? (
                            <img
                              src={slot.icon}
                              alt={slot.name}
                              className="w-[82%] h-[82%] max-w-9 max-h-9 object-contain group-hover:scale-105 group-focus-visible:scale-105 transition-transform"
                            />
                          ) : (
                            <span className="text-[10px] sm:text-xs font-bold text-[#fbf1d4] group-hover:text-[#ff9a3c] transition-colors font-display select-none">
                              {slot.placeholder}
                            </span>
                          )}
                          <span className="absolute left-0 top-0 w-2 h-2 border-l-2 border-t-2 border-[#ff9a3c] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none" />
                          <span className="absolute right-0 top-0 w-2 h-2 border-r-2 border-t-2 border-[#ff9a3c] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none" />
                          <span className="absolute left-0 bottom-0 w-2 h-2 border-l-2 border-b-2 border-[#ff9a3c] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none" />
                          <span className="absolute right-0 bottom-0 w-2 h-2 border-r-2 border-b-2 border-[#ff9a3c] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none" />
                          <span
                            id={`skill-tooltip-${idx}`}
                            role="tooltip"
                            className="absolute bottom-full left-1/2 z-50 mb-1 -translate-x-1/2 whitespace-nowrap border-2 border-[#5b2a7b] bg-[#160c34] px-2 py-1 font-pixel text-[10px] sm:text-xs leading-none tracking-wide text-[#21ecff] shadow-[0_2px_8px_rgba(22,12,52,0.8)] pixel-corners-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none"
                          >
                            {slot.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tooltip bar beneath grid */}
                  <div className="absolute top-[101.5%] left-0 right-0 text-center text-xs sm:text-sm text-[#1b1830] font-bold truncate select-none px-1">
                    {hoveredSlot ? (
                      <span><strong className="text-[#ff9a3c]">{hoveredSlot.name}:</strong> <span className="text-[#1b1830] font-normal">{hoveredSlot.desc} ({hoveredSlot.level})</span></span>
                    ) : (
                      <span className="text-[#4a4378] italic">Hover over any slot to inspect skill capabilities</span>
                    )}
                  </div>
                </div>

                {/* Right Page: 4 Separate Retro Windows-Style Subsystems */}
                <div
                  className="absolute pointer-events-auto pr-1 sm:pr-2 pt-1 sm:pt-2 space-y-1.5 sm:space-y-2"
                  style={{
                    left: '54.5%',
                    top: '16%',
                    width: '39%',
                    height: '75%',
                  }}
                >
                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5 h-full content-start">
                    <RetroWindowsCard
                      title="AI_VISION.EXE"
                      items={[
                        'YOLOv8 Sub-mm AOI',
                        'Ollama Vision (Llava)',
                        'Mistral 7B QLoRA',
                        'PyTorch & OpenCV',
                        'CNN GTSRB (43 Cls)',
                      ]}
                    />
                    <RetroWindowsCard
                      title="AGENT_PROTO.EXE"
                      items={[
                        'Model Context (MCP)',
                        'Google AP2 Mandates',
                        'ReAct Multi-Tool (5-Iter)',
                        'Decoupled Agentic RAG',
                        'Typed SSE Streaming',
                      ]}
                    />
                    <RetroWindowsCard
                      title="BACKEND.EXE"
                      items={[
                        'FastAPI & Flask APIs',
                        'Next.js 16 & React 19',
                        'TypeScript & ESNext',
                        'C++, Java, C# Core',
                        'Tailwind CSS & Canvas',
                      ]}
                    />
                    <RetroWindowsCard
                      title="DATA_INFRA.EXE"
                      items={[
                        'MongoDB Atlas Schema',
                        'Thread-Safe SQLite',
                        'AWS Cloud Pract.',
                        '5 AI PC Builds',
                        'OpenPyXL & ReportLab',
                      ]}
                    />
                  </div>
                </div>

              </div>
            )}

            {/* ========================================================= */}
            {/* TAB 2: WORK EXPERIENCE (Directly inked on parchment)      */}
            {/* ========================================================= */}
            {activeTab === 'experience' && (
              <div className="absolute inset-x-0 bottom-0 top-[16%] flex flex-col lg:flex-row justify-between gap-8 pointer-events-auto px-4 sm:px-8 lg:px-12 pb-4 text-[#2b271d]">
                
                {/* Left Page: Asrix BHD */}
                <div className="w-full lg:w-[46%] h-full flex flex-col justify-start pt-1 pl-1 space-y-2">
                  <div className="space-y-0.5">
                    <span className="text-xs px-2.5 py-0.5 rounded bg-[#C89448] text-[#FAF2DE] font-bold uppercase tracking-wider">
                      Industry Placement
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-ink-shadow">
                      Asrix BHD
                    </h3>
                    <div className="h-[2px] bg-[#C89448]" />
                    <p className="text-xs sm:text-sm font-bold text-[#756f45]">AI Engineering WBL • Sept 2025 – June 2026</p>
                  </div>

                  <div className="space-y-1.5 text-xs sm:text-sm text-[#474329] leading-relaxed font-semibold">
                    <p>• Engineered sequential computer vision detection pipelines using YOLO architectures for real-time video feeds.</p>
                    <p>• Fine-tuned open-source local LLM (Mistral 7B) on custom HuggingFace datasets for structured telemetry extraction.</p>
                    <p>• Partnered with engineering teams to bridge model inference loops with high-availability production APIs.</p>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1.5 border-t border-[#C89448]">
                    {['YOLOv8', 'Mistral 7B', 'Unsloth', 'OpenCV', 'FastAPI'].map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-[#DFB368]/50 text-xs font-bold text-[#3b3628] pixel-corners-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Page: GotGame */}
                <div className="w-full lg:w-[46%] h-full flex flex-col justify-start pt-1 pr-1 space-y-2">
                  <div className="space-y-0.5">
                    <span className="text-xs px-2.5 py-0.5 bg-[#C89448] text-[#FAF2DE] font-bold uppercase tracking-wider pixel-corners-sm">
                      Teaching & Instruction
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-ink-shadow">
                      GotGame / WeCode (Nokia)
                    </h3>
                    <div className="h-[2px] bg-[#C89448]" />
                    <p className="text-xs sm:text-sm font-bold text-[#756f45]">Assistant Coding Teacher • 2019</p>
                  </div>

                  <div className="space-y-1.5 text-xs sm:text-sm text-[#474329] leading-relaxed font-semibold">
                    <p>• Translated complex engineering logic, data structures, and algorithms into accessible workshop modules.</p>
                    <p>• Conducted live debugging and refactored student implementations across Java and Python.</p>
                    <p>• Mentored attendees in clean code architecture and test-driven development.</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#C89448]">
                    {['Java', 'Python', 'Data Structures', 'OOP', 'Live Debugging'].map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-[#DFB368]/50 text-xs font-bold text-[#3b3628] pixel-corners-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* TAB 3: EDUCATION (Directly inked on parchment)            */}
            {/* ========================================================= */}
            {activeTab === 'education' && (
              <div className="absolute inset-x-0 bottom-0 top-[16%] flex flex-col lg:flex-row justify-between gap-8 pointer-events-auto px-4 sm:px-8 lg:px-12 pb-4 text-[#2b271d]">
                
                {/* Left Page: Degree & Honors */}
                <div className="w-full lg:w-[46%] h-full flex flex-col justify-start pt-1 pl-1 space-y-2">
                  <div className="space-y-0.5">
                    <span className="text-xs px-2.5 py-0.5 bg-[#C89448] text-[#FAF2DE] font-bold uppercase tracking-wider pixel-corners-sm">
                      Dual Award Degree
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-ink-shadow">
                      Taylor's & UWE Bristol
                    </h3>
                    <div className="h-[2px] bg-[#C89448]" />
                    <p className="text-xs sm:text-sm font-bold text-[#756f45]">
                      BSc (Hons) Computer Science — AI Specialisation (Sept 2023 – June 2026)
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-[#3b3628]">
                    <div className="p-2 bg-[#DFB368]/40 border border-[#C89448] pixel-corners-sm">
                      <div className="text-xs text-[#756f45]">Standing</div>
                      <div className="text-xl font-bold text-[#3b3628]">CGPA 3.49</div>
                    </div>
                    <div className="p-2 bg-[#DFB368]/40 border border-[#C89448] pixel-corners-sm">
                      <div className="text-xs text-[#756f45]">Honours</div>
                      <div className="text-xs sm:text-sm font-bold text-[#3b3628]">Dean's List 2025</div>
                    </div>
                  </div>

                  <div className="p-2 bg-[#DFB368]/40 border border-[#C89448] text-xs text-[#3b3628] pixel-corners-sm">
                    <strong>Leadership:</strong> Founding Treasurer, African Society (Oct 2024 – Ongoing)
                  </div>
                </div>

                {/* Right Page: Certifications */}
                <div className="w-full lg:w-[46%] h-full flex flex-col justify-start pt-1 pr-1 space-y-1.5">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-ink-shadow">
                      Certified Credentials & Diplomas
                    </h3>
                    <div className="mt-1 h-[2px] bg-[#C89448]" />
                  </div>

                  <ul className="space-y-1 text-xs text-[#3b3628] font-semibold">
                    <li className="p-1.5 bg-[#DFB368]/40 border border-[#C89448] flex items-center justify-between pixel-corners-sm">
                      <div>
                        <div className="font-bold text-[#3b3628]">CS50 Introduction to AI with Python</div>
                        <div className="text-xs text-[#756f45]">Harvard University / edX (2024)</div>
                      </div>
                      <Award className="w-4 h-4 text-[#756f45]" />
                    </li>
                    <li className="p-1.5 bg-[#DFB368]/40 border border-[#C89448] flex items-center justify-between pixel-corners-sm">
                      <div>
                        <div className="font-bold text-[#3b3628]">AWS Certified Cloud Practitioner</div>
                        <div className="text-xs text-[#756f45]">Amazon Web Services (2024)</div>
                      </div>
                      <Award className="w-4 h-4 text-[#756f45]" />
                    </li>
                    <li className="p-1.5 bg-[#DFB368]/40 border border-[#C89448] flex items-center justify-between pixel-corners-sm">
                      <div>
                        <div className="font-bold text-[#3b3628]">Oracle Java Foundations Certified</div>
                        <div className="text-xs text-[#756f45]">Oracle Corporation (2023)</div>
                      </div>
                      <Award className="w-4 h-4 text-[#756f45]" />
                    </li>
                    <li className="p-1.5 bg-[#DFB368]/40 border border-[#C89448] flex items-center justify-between pixel-corners-sm">
                      <div>
                        <div className="font-bold text-[#3b3628]">Salesforce Certified Trailblazer</div>
                        <div className="text-xs text-[#756f45]">Salesforce (2023)</div>
                      </div>
                      <Award className="w-4 h-4 text-[#756f45]" />
                    </li>
                  </ul>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
