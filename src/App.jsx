import { useState, useEffect, useRef, useCallback } from "react";
import {
  Menu, X, ArrowRight, ArrowUpRight, Check, Lock, Unlock,
  Plus, Trash2, Save, Settings, LayoutGrid,
  Package, MessageSquareQuote, Image as ImageIcon, RotateCcw,
  Facebook, Mail, Phone, MapPin, Sparkles, PenTool, Layers, Palette,
  ImagePlus,
} from "lucide-react";

/* ----------------------------------------------------------------
   DEFAULT CONTENT — used to seed storage on first load
---------------------------------------------------------------- */
const DEFAULT_DATA = {
  brand: {
    name: "Logo Designer Bangladesh",
    tagline: "Identity, drawn with intent.",
    description:
      "We design logos, brand systems, and the full range of graphic work — from business cards to social campaigns — for businesses across Bangladesh and beyond.",
    facebook: "https://www.facebook.com/LogoDesignerBangladesh",
    email: "hello@logodesignerbd.com",
    phone: "+880 1700-000000",
    location: "Dhaka, Bangladesh",
    logoUrl: "",
    heroImageUrl: "",
    portfolioBgImageUrl: "",
    ctaBgImageUrl: "",
  },
  packages: [
    {
      id: "pkg-1",
      name: "Starter Mark",
      price: "3,500",
      currency: "BDT",
      period: "one-time",
      tagline: "A clean, custom logo to get you live.",
      features: [
        "2 initial concepts",
        "2 rounds of revision",
        "Final files in PNG & JPG",
        "3 business day delivery",
      ],
      highlighted: false,
    },
    {
      id: "pkg-2",
      name: "Brand Identity",
      price: "9,500",
      currency: "BDT",
      period: "one-time",
      tagline: "A logo plus the system to use it well.",
      features: [
        "4 initial concepts",
        "Unlimited revisions",
        "Full vector source files",
        "Business card & letterhead",
        "Brand color & type guide",
        "5 business day delivery",
      ],
      highlighted: true,
    },
    {
      id: "pkg-3",
      name: "Full Studio",
      price: "22,000",
      currency: "BDT",
      period: "one-time",
      tagline: "Everything you need to launch a brand.",
      features: [
        "Everything in Brand Identity",
        "Social media kit (10 templates)",
        "Brochure or flyer design",
        "Packaging or signage mockup",
        "Dedicated designer on call",
        "10 business day delivery",
      ],
      highlighted: false,
    },
  ],
  services: [
    { id: "s-1", title: "Logo Design", text: "Original marks built from a brief, not a template library.", icon: "PenTool" },
    { id: "s-2", title: "Brand Identity", text: "Color, type, and usage rules that keep a brand consistent.", icon: "Palette" },
    { id: "s-3", title: "Print & Packaging", text: "Business cards, letterheads, boxes, and labels that hold up off-screen.", icon: "Layers" },
    { id: "s-4", title: "Social & Digital", text: "Templates and creatives sized and styled for every platform.", icon: "Sparkles" },
  ],
  portfolio: [
    { id: "p-1", title: "Anchor & Co.", category: "Logo Design", seed: 1, palette: ["#E8A33D", "#16181D"], imageUrl: "" },
    { id: "p-2", title: "Verdant Foods", category: "Brand Identity", seed: 2, palette: ["#5C7A6B", "#F7F4EC"], imageUrl: "" },
    { id: "p-3", title: "Kona Coffee House", category: "Packaging", seed: 3, palette: ["#C45D3E", "#16181D"], imageUrl: "" },
    { id: "p-4", title: "Pulse Fitness", category: "Logo Design", seed: 4, palette: ["#16181D", "#E8A33D"], imageUrl: "" },
    { id: "p-5", title: "Northbound Travel", category: "Social Kit", seed: 5, palette: ["#5C7A6B", "#C45D3E"], imageUrl: "" },
    { id: "p-6", title: "Maple & Co Bakery", category: "Brand Identity", seed: 6, palette: ["#E8A33D", "#5C7A6B"], imageUrl: "" },
  ],
  testimonials: [
    { id: "t-1", name: "Rafiq Hasan", role: "Founder, Anchor & Co.", text: "They understood what we wanted before we'd fully explained it. The mark still feels fresh a year later." },
    { id: "t-2", name: "Mitu Akter", role: "Owner, Maple & Co Bakery", text: "Fast turnaround, clear communication, and the brand guide made it easy to brief our printer." },
    { id: "t-3", name: "Shahed Karim", role: "Marketing Lead, Pulse Fitness", text: "The social kit alone saved us weeks of design work. Everything matched the logo perfectly." },
  ],
  stats: [
    { id: "st-1", value: "5,300+", label: "Facebook followers" },
    { id: "st-2", value: "400+", label: "Projects delivered" },
    { id: "st-3", value: "3 day", label: "Avg. first concept" },
    { id: "st-4", value: "98%", label: "Client satisfaction" },
  ],
};

const ICON_MAP = { PenTool, Palette, Layers, Sparkles, Package, LayoutGrid, ImageIcon };

/* ----------------------------------------------------------------
   STORAGE HELPERS
---------------------------------------------------------------- */
const STORAGE_KEY = "ldb-site-content";

async function loadContent() {
  try {
    const result = await window.storage.get(STORAGE_KEY, true);
    if (result && result.value) {
      const parsed = JSON.parse(result.value);
      return {
        ...DEFAULT_DATA,
        ...parsed,
        brand: { ...DEFAULT_DATA.brand, ...parsed.brand },
      };
    }
  } catch (e) {
    /* key doesn't exist yet */
  }
  return DEFAULT_DATA;
}

async function saveContent(data) {
  await window.storage.set(STORAGE_KEY, JSON.stringify(data), true);
}

/* ----------------------------------------------------------------
   SCROLL REVEAL HOOK — orchestrated fade+rise on scroll into view
---------------------------------------------------------------- */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setVisible(true); return; }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, y = 24, style = {} }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : `translateY(${y}px)`,
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------------
   PARALLAX HOOK — tracks scroll offset for a given container
---------------------------------------------------------------- */
function useParallax(strength = 0.15) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          setOffset(rect.top * strength);
        }
        raf = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [strength]);
  return [ref, offset];
}

/* ----------------------------------------------------------------
   GENERATIVE LOGOMARK SVG — abstract placeholder portfolio art
---------------------------------------------------------------- */
function Logomark({ seed = 1, palette = ["#E8A33D", "#16181D"], size = 120 }) {
  const rand = (n) => {
    const x = Math.sin(seed * 999 + n * 137.13) * 10000;
    return x - Math.floor(x);
  };
  const shapes = [];
  const cx = 60, cy = 60;
  const shapeType = Math.floor(rand(1) * 4);

  if (shapeType === 0) {
    for (let i = 0; i < 3; i++) {
      const r = 38 - i * 11;
      const rot = rand(i + 2) * 360;
      shapes.push(
        <rect key={i} x={cx - r} y={cy - r} width={r * 2} height={r * 2}
          fill="none" stroke={palette[i % palette.length]} strokeWidth="3"
          transform={`rotate(${rot} ${cx} ${cy})`} rx="6" />
      );
    }
  } else if (shapeType === 1) {
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2 + rand(i + 5);
      const r = 30;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      shapes.push(<circle key={i} cx={x} cy={y} r={16 - i} fill={palette[i % palette.length]} opacity={0.85} />);
    }
  } else if (shapeType === 2) {
    const pts = Array.from({ length: 5 }, (_, i) => {
      const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
      const r = 34;
      return `${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`;
    }).join(" ");
    shapes.push(<polygon key="poly" points={pts} fill="none" stroke={palette[0]} strokeWidth="3" />);
    shapes.push(<circle key="dot" cx={cx} cy={cy} r="6" fill={palette[1]} />);
  } else {
    for (let i = 0; i < 5; i++) {
      const w = 6;
      const h = 20 + rand(i + 3) * 24;
      const x = cx - 40 + i * 18;
      shapes.push(<rect key={i} x={x} y={cy - h / 2} width={w} height={h} rx={3}
        fill={i % 2 === 0 ? palette[0] : palette[1]} />);
    }
  }

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label="Logo concept">
      <rect x="0" y="0" width="120" height="120" rx="14" fill="#F7F4EC" />
      {shapes}
    </svg>
  );
}

/* ----------------------------------------------------------------
   PORTFOLIO ART — shows real image if set, else generated logomark
---------------------------------------------------------------- */
function PortfolioArt({ item, size = 120 }) {
  const [errored, setErrored] = useState(false);
  const hasImage = item.imageUrl && item.imageUrl.trim() && !errored;

  if (hasImage) {
    return (
      <img
        src={item.imageUrl}
        alt={item.title}
        onError={() => setErrored(true)}
        style={{
          width: size, height: size, objectFit: "cover",
          borderRadius: 14, display: "block", background: "#F7F4EC",
        }}
      />
    );
  }
  return <Logomark seed={item.seed} palette={item.palette} size={size} />;
}

/* ----------------------------------------------------------------
   SITE LOGO — shows uploaded image if set, else the "L" mark
---------------------------------------------------------------- */
function SiteLogo({ logoUrl, size = 32 }) {
  const [errored, setErrored] = useState(false);
  if (logoUrl && logoUrl.trim() && !errored) {
    return (
      <img
        src={logoUrl}
        alt="Logo"
        onError={() => setErrored(true)}
        style={{ width: size, height: size, objectFit: "cover", borderRadius: 8, flexShrink: 0 }}
      />
    );
  }
  return (
    <div style={{
      width: size, height: size, borderRadius: 8, background: "#16181D",
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    }}>
      <span style={{ color: "#E8A33D", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: size * 0.5 }}>L</span>
    </div>
  );
}

/* ----------------------------------------------------------------
   ANIMATED BACKDROP — drifting gradient blobs for the hero
---------------------------------------------------------------- */
function AnimatedBackdrop() {
  return (
    <div aria-hidden="true" style={{
      position: "absolute", inset: 0, overflow: "hidden", zIndex: 0, pointerEvents: "none",
    }}>
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.5 }}>
        <defs>
          <pattern id="grain-dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#16181D" opacity="0.06" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grain-dots)" />
      </svg>
    </div>
  );
}

/* ----------------------------------------------------------------
   SHARED UI BITS
---------------------------------------------------------------- */
function Eyebrow({ children }) {
  return (
    <div style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 12.5,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "#C45D3E",
      fontWeight: 600,
      marginBottom: 14,
    }}>
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub, light }) {
  return (
    <Reveal>
      <div style={{ maxWidth: 640, marginBottom: 56 }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(28px, 4vw, 42px)",
          fontWeight: 600,
          lineHeight: 1.15,
          color: light ? "#F7F4EC" : "#16181D",
          margin: 0,
          marginBottom: sub ? 16 : 0,
          letterSpacing: "-0.01em",
        }}>
          {title}
        </h2>
        {sub && (
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 16.5,
            lineHeight: 1.6,
            color: light ? "rgba(247,244,236,0.7)" : "#5b5b58",
            margin: 0,
          }}>
            {sub}
          </p>
        )}
      </div>
    </Reveal>
  );
}

/* ----------------------------------------------------------------
   ADMIN PANEL
---------------------------------------------------------------- */
const ADMIN_PASSWORD = "sahporan1997";

function AdminPanel({ data, setData, onClose, onSave, saveStatus }) {
  const [tab, setTab] = useState("brand");
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);

  if (!authed) {
    return (
      <div style={overlayStyle}>
        <div style={{ ...panelStyle, maxWidth: 380, padding: 36 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Lock size={18} color="#16181D" />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 18 }}>Admin access</span>
            </div>
            <button onClick={onClose} style={iconBtnStyle}><X size={18} /></button>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#5b5b58", marginBottom: 20 }}>
            Enter the admin password to edit packages, portfolio, images, and site content.
          </p>
          <input
            type="password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setPwError(false); }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (pw === ADMIN_PASSWORD) setAuthed(true);
                else setPwError(true);
              }
            }}
            placeholder="Password"
            style={inputStyle}
            autoFocus
          />
          {pwError && (
            <p style={{ color: "#C45D3E", fontSize: 13, fontFamily: "'Inter', sans-serif", marginTop: 8 }}>
              Incorrect password. Try again.
            </p>
          )}
          <button
            onClick={() => { if (pw === ADMIN_PASSWORD) setAuthed(true); else setPwError(true); }}
            style={{ ...primaryBtnStyle, width: "100%", marginTop: 16, justifyContent: "center" }}
          >
            Unlock <Unlock size={15} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={overlayStyle}>
      <div style={{ ...panelStyle, width: "100%", maxWidth: 920, height: "85vh", display: "flex", flexDirection: "column" }}>
        {/* header */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "20px 28px", borderBottom: "1px solid #ECE7DA", flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Settings size={18} color="#16181D" />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 18 }}>Site admin</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <SaveIndicator status={saveStatus} />
            <button onClick={onClose} style={iconBtnStyle}><X size={18} /></button>
          </div>
        </div>

        {/* tabs */}
        <div style={{ display: "flex", gap: 4, padding: "12px 28px 0", borderBottom: "1px solid #ECE7DA", flexShrink: 0, overflowX: "auto" }}>
          {[
            { id: "brand", label: "Brand", icon: LayoutGrid },
            { id: "media", label: "Images", icon: ImagePlus },
            { id: "packages", label: "Packages", icon: Package },
            { id: "services", label: "Services", icon: Sparkles },
            { id: "portfolio", label: "Portfolio", icon: ImageIcon },
            { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={tabBtnStyle(tab === t.id)}>
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>

        {/* body */}
        <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
          {tab === "brand" && <BrandTab data={data} setData={setData} />}
          {tab === "media" && <MediaTab data={data} setData={setData} />}
          {tab === "packages" && <PackagesTab data={data} setData={setData} />}
          {tab === "services" && <ServicesTab data={data} setData={setData} />}
          {tab === "portfolio" && <PortfolioTab data={data} setData={setData} />}
          {tab === "testimonials" && <TestimonialsTab data={data} setData={setData} />}
        </div>

        {/* footer */}
        <div style={{
          padding: "16px 28px", borderTop: "1px solid #ECE7DA", flexShrink: 0,
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <button
            onClick={() => { if (window.confirm("Reset all content to defaults? This can't be undone.")) { setData(DEFAULT_DATA); onSave(DEFAULT_DATA); } }}
            style={{ ...textBtnStyle, color: "#C45D3E" }}
          >
            <RotateCcw size={14} /> Reset to defaults
          </button>
          <button onClick={() => onSave(data)} style={primaryBtnStyle}>
            <Save size={15} /> Save changes
          </button>
        </div>
      </div>
    </div>
  );
}

function SaveIndicator({ status }) {
  if (status === "saving") return <span style={{ fontSize: 12.5, color: "#a3a39c", fontFamily: "'JetBrains Mono', monospace" }}>saving…</span>;
  if (status === "saved") return <span style={{ fontSize: 12.5, color: "#5C7A6B", fontFamily: "'JetBrains Mono', monospace" }}>✓ saved</span>;
  if (status === "error") return <span style={{ fontSize: 12.5, color: "#C45D3E", fontFamily: "'JetBrains Mono', monospace" }}>save failed</span>;
  return null;
}

function FieldLabel({ children }) {
  return <label style={{ display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "#8a8a82", marginBottom: 6, marginTop: 16 }}>{children}</label>;
}

function ImagePreview({ url, height = 110 }) {
  const [errored, setErrored] = useState(false);
  useEffect(() => setErrored(false), [url]);
  if (!url || !url.trim()) {
    return (
      <div style={{
        height, borderRadius: 10, background: "#F2EEE2", border: "1px dashed #D8D2C0",
        display: "flex", alignItems: "center", justifyContent: "center", marginTop: 8,
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, color: "#a3a39c" }}>no image set</span>
      </div>
    );
  }
  if (errored) {
    return (
      <div style={{
        height, borderRadius: 10, background: "#FBEFEA", border: "1px dashed #E0A88F",
        display: "flex", alignItems: "center", justifyContent: "center", marginTop: 8,
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, color: "#C45D3E" }}>image failed to load</span>
      </div>
    );
  }
  return (
    <img
      src={url}
      alt="Preview"
      onError={() => setErrored(true)}
      style={{ height, width: "100%", objectFit: "cover", borderRadius: 10, marginTop: 8, display: "block" }}
    />
  );
}

function BrandTab({ data, setData }) {
  const b = data.brand;
  const update = (k, v) => setData({ ...data, brand: { ...b, [k]: v } });
  return (
    <div style={{ maxWidth: 560 }}>
      <FieldLabel>Company name</FieldLabel>
      <input style={inputStyle} value={b.name} onChange={(e) => update("name", e.target.value)} />
      <FieldLabel>Tagline</FieldLabel>
      <input style={inputStyle} value={b.tagline} onChange={(e) => update("tagline", e.target.value)} />
      <FieldLabel>Description</FieldLabel>
      <textarea style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} value={b.description} onChange={(e) => update("description", e.target.value)} />
      <FieldLabel>Facebook URL</FieldLabel>
      <input style={inputStyle} value={b.facebook} onChange={(e) => update("facebook", e.target.value)} />
      <FieldLabel>Email</FieldLabel>
      <input style={inputStyle} value={b.email} onChange={(e) => update("email", e.target.value)} />
      <FieldLabel>Phone</FieldLabel>
      <input style={inputStyle} value={b.phone} onChange={(e) => update("phone", e.target.value)} />
      <FieldLabel>Location</FieldLabel>
      <input style={inputStyle} value={b.location} onChange={(e) => update("location", e.target.value)} />

      <div style={{ marginTop: 28, marginBottom: 8, fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "#8a8a82" }}>Stats strip</div>
      {data.stats.map((s, i) => (
        <div key={s.id} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input style={{ ...inputStyle, marginTop: 0, flex: "0 0 100px" }} value={s.value}
            onChange={(e) => { const stats = [...data.stats]; stats[i] = { ...s, value: e.target.value }; setData({ ...data, stats }); }} />
          <input style={{ ...inputStyle, marginTop: 0, flex: 1 }} value={s.label}
            onChange={(e) => { const stats = [...data.stats]; stats[i] = { ...s, label: e.target.value }; setData({ ...data, stats }); }} />
        </div>
      ))}
    </div>
  );
}

function MediaTab({ data, setData }) {
  const b = data.brand;
  const update = (k, v) => setData({ ...data, brand: { ...b, [k]: v } });
  return (
    <div style={{ maxWidth: 560 }}>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "#8a8a82", marginBottom: 8 }}>
        Paste links to images hosted elsewhere (Imgur, a public Google Drive link, Postimages, etc.). Leave any field blank to keep the built-in design.
      </p>

      <div style={{ marginTop: 24, padding: 18, background: "#fff", border: "1px solid #ECE7DA", borderRadius: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <SiteLogo logoUrl={b.logoUrl} size={28} />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}>Site logo</span>
        </div>
        <FieldLabel>Logo image URL</FieldLabel>
        <input style={inputStyle} placeholder="https://i.imgur.com/your-logo.png" value={b.logoUrl} onChange={(e) => update("logoUrl", e.target.value)} />
        <p style={{ fontSize: 12, color: "#a3a39c", marginTop: 6 }}>Shows in the top-left nav. A square image works best. Falls back to the "L" mark if empty or broken.</p>
      </div>

      <div style={{ marginTop: 18, padding: 18, background: "#fff", border: "1px solid #ECE7DA", borderRadius: 12 }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}>Hero background</span>
        <FieldLabel>Image URL</FieldLabel>
        <input style={inputStyle} placeholder="https://i.imgur.com/hero-bg.jpg" value={b.heroImageUrl} onChange={(e) => update("heroImageUrl", e.target.value)} />
        <ImagePreview url={b.heroImageUrl} />
        <p style={{ fontSize: 12, color: "#a3a39c", marginTop: 6 }}>Sits behind the homepage headline with a dark overlay for readability. Leave blank to keep the animated gradient backdrop.</p>
      </div>

      <div style={{ marginTop: 18, padding: 18, background: "#fff", border: "1px solid #ECE7DA", borderRadius: 12 }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}>Portfolio section background</span>
        <FieldLabel>Image URL</FieldLabel>
        <input style={inputStyle} placeholder="https://i.imgur.com/work-bg.jpg" value={b.portfolioBgImageUrl} onChange={(e) => update("portfolioBgImageUrl", e.target.value)} />
        <ImagePreview url={b.portfolioBgImageUrl} />
        <p style={{ fontSize: 12, color: "#a3a39c", marginTop: 6 }}>Shows faintly behind the "Selected work" section. Leave blank to keep the solid dark background.</p>
      </div>

      <div style={{ marginTop: 18, padding: 18, background: "#fff", border: "1px solid #ECE7DA", borderRadius: 12 }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}>Contact section background</span>
        <FieldLabel>Image URL</FieldLabel>
        <input style={inputStyle} placeholder="https://i.imgur.com/contact-bg.jpg" value={b.ctaBgImageUrl} onChange={(e) => update("ctaBgImageUrl", e.target.value)} />
        <ImagePreview url={b.ctaBgImageUrl} />
        <p style={{ fontSize: 12, color: "#a3a39c", marginTop: 6 }}>Shows behind the closing call-to-action card.</p>
      </div>
    </div>
  );
}

function PackagesTab({ data, setData }) {
  const update = (id, patch) => setData({ ...data, packages: data.packages.map((p) => p.id === id ? { ...p, ...patch } : p) });
  const remove = (id) => setData({ ...data, packages: data.packages.filter((p) => p.id !== id) });
  const add = () => setData({
    ...data, packages: [...data.packages, {
      id: "pkg-" + Date.now(), name: "New Package", price: "0", currency: "BDT",
      period: "one-time", tagline: "Describe this package.", features: ["Feature one"], highlighted: false,
    }]
  });
  const updateFeature = (pkgId, idx, val) => {
    const pkg = data.packages.find((p) => p.id === pkgId);
    const features = [...pkg.features]; features[idx] = val;
    update(pkgId, { features });
  };
  const removeFeature = (pkgId, idx) => {
    const pkg = data.packages.find((p) => p.id === pkgId);
    update(pkgId, { features: pkg.features.filter((_, i) => i !== idx) });
  };
  const addFeature = (pkgId) => {
    const pkg = data.packages.find((p) => p.id === pkgId);
    update(pkgId, { features: [...pkg.features, "New feature"] });
  };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        {data.packages.map((pkg) => (
          <div key={pkg.id} style={cardEditStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <FieldLabel>Package name</FieldLabel>
              <button onClick={() => remove(pkg.id)} style={iconBtnStyle}><Trash2 size={14} color="#C45D3E" /></button>
            </div>
            <input style={inputStyle} value={pkg.name} onChange={(e) => update(pkg.id, { name: e.target.value })} />
            <FieldLabel>Tagline</FieldLabel>
            <input style={inputStyle} value={pkg.tagline} onChange={(e) => update(pkg.id, { tagline: e.target.value })} />
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ flex: 1 }}>
                <FieldLabel>Price</FieldLabel>
                <input style={inputStyle} value={pkg.price} onChange={(e) => update(pkg.id, { price: e.target.value })} />
              </div>
              <div style={{ flex: 1 }}>
                <FieldLabel>Currency</FieldLabel>
                <input style={inputStyle} value={pkg.currency} onChange={(e) => update(pkg.id, { currency: e.target.value })} />
              </div>
            </div>
            <FieldLabel>Billing period label</FieldLabel>
            <input style={inputStyle} value={pkg.period} onChange={(e) => update(pkg.id, { period: e.target.value })} />

            <div style={{ marginTop: 16, marginBottom: 6, fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, textTransform: "uppercase", color: "#8a8a82" }}>Features</div>
            {pkg.features.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                <input style={{ ...inputStyle, marginTop: 0, flex: 1 }} value={f} onChange={(e) => updateFeature(pkg.id, i, e.target.value)} />
                <button onClick={() => removeFeature(pkg.id, i)} style={iconBtnStyle}><X size={13} /></button>
              </div>
            ))}
            <button onClick={() => addFeature(pkg.id)} style={textBtnStyle}><Plus size={13} /> Add feature</button>

            <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16, fontFamily: "'Inter', sans-serif", fontSize: 13.5, cursor: "pointer" }}>
              <input type="checkbox" checked={pkg.highlighted} onChange={(e) => update(pkg.id, { highlighted: e.target.checked })} />
              Highlight as "Most popular"
            </label>
          </div>
        ))}
      </div>
      <button onClick={add} style={{ ...primaryBtnStyle, marginTop: 20 }}><Plus size={15} /> Add package</button>
    </div>
  );
}

function ServicesTab({ data, setData }) {
  const update = (id, patch) => setData({ ...data, services: data.services.map((s) => s.id === id ? { ...s, ...patch } : s) });
  const remove = (id) => setData({ ...data, services: data.services.filter((s) => s.id !== id) });
  const add = () => setData({ ...data, services: [...data.services, { id: "s-" + Date.now(), title: "New Service", text: "Describe this service.", icon: "Sparkles" }] });
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {data.services.map((s) => (
          <div key={s.id} style={cardEditStyle}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <FieldLabel>Title</FieldLabel>
              <button onClick={() => remove(s.id)} style={iconBtnStyle}><Trash2 size={14} color="#C45D3E" /></button>
            </div>
            <input style={inputStyle} value={s.title} onChange={(e) => update(s.id, { title: e.target.value })} />
            <FieldLabel>Description</FieldLabel>
            <textarea style={{ ...inputStyle, minHeight: 70 }} value={s.text} onChange={(e) => update(s.id, { text: e.target.value })} />
            <FieldLabel>Icon</FieldLabel>
            <select style={inputStyle} value={s.icon} onChange={(e) => update(s.id, { icon: e.target.value })}>
              {Object.keys(ICON_MAP).map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
        ))}
      </div>
      <button onClick={add} style={{ ...primaryBtnStyle, marginTop: 20 }}><Plus size={15} /> Add service</button>
    </div>
  );
}

function PortfolioTab({ data, setData }) {
  const update = (id, patch) => setData({ ...data, portfolio: data.portfolio.map((p) => p.id === id ? { ...p, ...patch } : p) });
  const remove = (id) => setData({ ...data, portfolio: data.portfolio.filter((p) => p.id !== id) });
  const add = () => setData({
    ...data, portfolio: [...data.portfolio, {
      id: "p-" + Date.now(), title: "New Project", category: "Logo Design",
      seed: Math.floor(Math.random() * 999), palette: ["#E8A33D", "#16181D"], imageUrl: "",
    }]
  });
  return (
    <div>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "#8a8a82", marginBottom: 16 }}>
        Paste a link to a hosted image (Imgur, a public Google Drive link, etc.) to show your real project photo. Leave it blank to keep the generated placeholder shape.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
        {data.portfolio.map((p) => (
          <div key={p.id} style={cardEditStyle}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
              <PortfolioArt item={p} size={90} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <FieldLabel>Project title</FieldLabel>
              <button onClick={() => remove(p.id)} style={iconBtnStyle}><Trash2 size={14} color="#C45D3E" /></button>
            </div>
            <input style={inputStyle} value={p.title} onChange={(e) => update(p.id, { title: e.target.value })} />
            <FieldLabel>Category</FieldLabel>
            <input style={inputStyle} value={p.category} onChange={(e) => update(p.id, { category: e.target.value })} />
            <FieldLabel>Image URL</FieldLabel>
            <input
              style={inputStyle}
              placeholder="https://i.imgur.com/your-image.jpg"
              value={p.imageUrl || ""}
              onChange={(e) => update(p.id, { imageUrl: e.target.value })}
            />
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#a3a39c", marginTop: 14, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Fallback shape (used only if no image URL)
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input type="color" value={p.palette[0]} onChange={(e) => update(p.id, { palette: [e.target.value, p.palette[1]] })} style={colorInputStyle} />
              <input type="color" value={p.palette[1]} onChange={(e) => update(p.id, { palette: [p.palette[0], e.target.value] })} style={colorInputStyle} />
              <button onClick={() => update(p.id, { seed: Math.floor(Math.random() * 999) })} style={{ ...textBtnStyle, marginTop: 0 }}>
                <RotateCcw size={13} /> Shuffle
              </button>
            </div>
          </div>
        ))}
      </div>
      <button onClick={add} style={{ ...primaryBtnStyle, marginTop: 20 }}><Plus size={15} /> Add project</button>
    </div>
  );
}

function TestimonialsTab({ data, setData }) {
  const update = (id, patch) => setData({ ...data, testimonials: data.testimonials.map((t) => t.id === id ? { ...t, ...patch } : t) });
  const remove = (id) => setData({ ...data, testimonials: data.testimonials.filter((t) => t.id !== id) });
  const add = () => setData({ ...data, testimonials: [...data.testimonials, { id: "t-" + Date.now(), name: "Client name", role: "Role, Company", text: "What they said about working with you." }] });
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        {data.testimonials.map((t) => (
          <div key={t.id} style={cardEditStyle}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <FieldLabel>Client name</FieldLabel>
              <button onClick={() => remove(t.id)} style={iconBtnStyle}><Trash2 size={14} color="#C45D3E" /></button>
            </div>
            <input style={inputStyle} value={t.name} onChange={(e) => update(t.id, { name: e.target.value })} />
            <FieldLabel>Role / company</FieldLabel>
            <input style={inputStyle} value={t.role} onChange={(e) => update(t.id, { role: e.target.value })} />
            <FieldLabel>Testimonial</FieldLabel>
            <textarea style={{ ...inputStyle, minHeight: 80 }} value={t.text} onChange={(e) => update(t.id, { text: e.target.value })} />
          </div>
        ))}
      </div>
      <button onClick={add} style={{ ...primaryBtnStyle, marginTop: 20 }}><Plus size={15} /> Add testimonial</button>
    </div>
  );
}

/* ----------------------------------------------------------------
   STYLE CONSTANTS (admin)
---------------------------------------------------------------- */
const overlayStyle = {
  position: "fixed", inset: 0, background: "rgba(22,24,29,0.6)",
  display: "flex", alignItems: "center", justifyContent: "center",
  zIndex: 1000, padding: 20, backdropFilter: "blur(4px)",
};
const panelStyle = {
  background: "#FCFAF4", borderRadius: 16, boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
  border: "1px solid #ECE7DA",
};
const inputStyle = {
  width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #E2DDCE",
  background: "#fff", fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#16181D",
  outline: "none", boxSizing: "border-box",
};
const colorInputStyle = {
  width: 40, height: 38, borderRadius: 8, border: "1px solid #E2DDCE", padding: 2, cursor: "pointer", background: "#fff",
};
const primaryBtnStyle = {
  display: "inline-flex", alignItems: "center", gap: 8, background: "#16181D", color: "#F7F4EC",
  border: "none", borderRadius: 999, padding: "11px 20px", fontFamily: "'Inter', sans-serif",
  fontWeight: 600, fontSize: 14, cursor: "pointer",
};
const textBtnStyle = {
  display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: "none",
  color: "#16181D", fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
  cursor: "pointer", marginTop: 8, padding: 0,
};
const iconBtnStyle = {
  background: "none", border: "none", cursor: "pointer", display: "flex",
  alignItems: "center", padding: 4, borderRadius: 6, color: "#16181D",
};
const tabBtnStyle = (active) => ({
  display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: "none",
  borderBottom: active ? "2px solid #16181D" : "2px solid transparent",
  color: active ? "#16181D" : "#a3a39c", fontFamily: "'Inter', sans-serif",
  fontWeight: 600, fontSize: 13.5, padding: "8px 12px", cursor: "pointer", whiteSpace: "nowrap",
});
const cardEditStyle = {
  background: "#fff", border: "1px solid #ECE7DA", borderRadius: 12, padding: 16,
};

/* ----------------------------------------------------------------
   MAIN SITE
---------------------------------------------------------------- */
export default function App() {
  const [data, setData] = useState(DEFAULT_DATA);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [activePortfolioFilter, setActivePortfolioFilter] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const [heroParallaxRef, heroOffset] = useParallax(0.12);

  useEffect(() => {
    loadContent().then((d) => { setData(d); setLoading(false); });
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const handleSave = useCallback(async (toSave) => {
    setSaveStatus("saving");
    try {
      await saveContent(toSave);
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus(null), 2000);
    } catch (e) {
      setSaveStatus("error");
    }
  }, []);

  const categories = ["All", ...Array.from(new Set(data.portfolio.map((p) => p.category)))];
  const filteredPortfolio = activePortfolioFilter === "All"
    ? data.portfolio
    : data.portfolio.filter((p) => p.category === activePortfolioFilter);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#16181D", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#F7F4EC", fontFamily: "'JetBrains Mono', monospace", fontSize: 13, letterSpacing: "0.1em" }}>LOADING…</div>
      </div>
    );
  }

  const hasHeroImage = data.brand.heroImageUrl && data.brand.heroImageUrl.trim();
  const hasPortfolioBg = data.brand.portfolioBgImageUrl && data.brand.portfolioBgImageUrl.trim();
  const hasCtaBg = data.brand.ctaBgImageUrl && data.brand.ctaBgImageUrl.trim();

  return (
    <div style={{
      fontFamily: "'Inter', sans-serif", background: "#F7F4EC", color: "#16181D",
      minHeight: "100vh", width: "100%", position: "relative", overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }
        a { text-decoration: none; color: inherit; }
        ::selection { background: #E8A33D; color: #16181D; }
        .nav-link { position: relative; font-size: 14.5px; font-weight: 500; color: #16181D; cursor: pointer; }
        .nav-link:after { content: ''; position: absolute; left: 0; bottom: -4px; width: 0; height: 1.5px; background: #16181D; transition: width 0.25s ease; }
        .nav-link:hover:after { width: 100%; }
        .pkg-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .pkg-card:hover { transform: translateY(-4px); }
        .port-card { transition: transform 0.3s ease; cursor: pointer; }
        .port-card:hover { transform: translateY(-6px) scale(1.02); }
        .svc-card { transition: border-color 0.2s ease, transform 0.2s ease; }
        .svc-card:hover { border-color: #16181D; transform: translateY(-3px); }
        .cta-btn { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(0,0,0,0.18); }
        .admin-fab { transition: transform 0.2s ease; }
        .admin-fab:hover { transform: scale(1.08) rotate(20deg); }
        .mobile-only-btn { display: none; }

        @keyframes floatCard {
          0%, 100% { transform: translateY(0px) rotate(var(--r)); }
          50% { transform: translateY(-12px) rotate(var(--r)); }
        }
        @keyframes blobDrift1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(40px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes blobDrift2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-50px, 30px) scale(1.15); }
        }
        @keyframes blobDrift3 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(30px, 40px) scale(0.9); }
        }
        .blob {
          position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.45;
        }
        .blob-1 { width: 420px; height: 420px; background: #E8A33D; top: -120px; left: -80px; animation: blobDrift1 14s ease-in-out infinite; }
        .blob-2 { width: 360px; height: 360px; background: #C45D3E; top: 100px; right: -100px; animation: blobDrift2 18s ease-in-out infinite; }
        .blob-3 { width: 300px; height: 300px; background: #5C7A6B; bottom: -100px; left: 30%; animation: blobDrift3 16s ease-in-out infinite; opacity: 0.3; }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .glow-dot { animation: pulseGlow 2.4s ease-in-out infinite; }

        @media (max-width: 760px) {
          .desktop-nav { display: none !important; }
          .mobile-only-btn { display: flex !important; }
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-cards { display: none !important; }
          .blob { filter: blur(40px); }
        }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; animation: none !important; }
        }
      `}</style>

      {/* ===================== NAV ===================== */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100, background: "rgba(247,244,236,0.92)",
        backdropFilter: "blur(10px)", borderBottom: "1px solid #ECE7DA",
      }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("top")}>
            <SiteLogo logoUrl={data.brand.logoUrl} size={32} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16.5, letterSpacing: "-0.01em" }}>
              {data.brand.name}
            </span>
          </div>

          <nav className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 34 }}>
            <span className="nav-link" onClick={() => scrollTo("services")}>Services</span>
            <span className="nav-link" onClick={() => scrollTo("work")}>Work</span>
            <span className="nav-link" onClick={() => scrollTo("packages")}>Packages</span>
            <span className="nav-link" onClick={() => scrollTo("testimonials")}>Reviews</span>
            <span className="nav-link" onClick={() => scrollTo("contact")}>Contact</span>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href={data.brand.facebook} target="_blank" rel="noopener noreferrer" className="desktop-nav"
              style={{ ...primaryBtnStyle, padding: "9px 18px", fontSize: 13.5 }}>
              Get a Quote <ArrowUpRight size={14} />
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-only-btn" style={{ ...iconBtnStyle }}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <MobileNav open={menuOpen} setOpen={setMenuOpen} scrollTo={scrollTo} brand={data.brand} />
      </header>

      {/* ===================== HERO ===================== */}
      <section
        id="top"
        ref={(el) => { heroRef.current = el; heroParallaxRef.current = el; }}
        style={{ position: "relative", overflow: "hidden" }}
      >
        {hasHeroImage ? (
          <div style={{
            position: "absolute", inset: 0, zIndex: 0,
            backgroundImage: `linear-gradient(180deg, rgba(22,24,29,0.55), rgba(247,244,236,0.96)), url(${data.brand.heroImageUrl})`,
            backgroundSize: "cover", backgroundPosition: "center",
            transform: `translateY(${heroOffset}px)`,
          }} />
        ) : (
          <AnimatedBackdrop />
        )}

        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "72px 24px 90px", position: "relative", zIndex: 1 }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 48, alignItems: "center" }}>
            <div>
              <Reveal>
                <Eyebrow>Graphic Design Studio · Dhaka, Bangladesh</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 style={{
                  fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(36px, 5.5vw, 60px)",
                  fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em", margin: "0 0 22px",
                  color: hasHeroImage ? "#16181D" : "#16181D",
                }}>
                  {data.brand.tagline}
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p style={{ fontSize: 17.5, lineHeight: 1.65, color: "#5b5b58", maxWidth: 480, marginBottom: 32 }}>
                  {data.brand.description}
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <a href={data.brand.facebook} target="_blank" rel="noopener noreferrer" className="cta-btn"
                    style={{ ...primaryBtnStyle, padding: "14px 26px", fontSize: 15 }}>
                    See our Facebook portfolio <ArrowUpRight size={16} />
                  </a>
                  <button onClick={() => scrollTo("packages")} className="cta-btn" style={{
                    ...primaryBtnStyle, padding: "14px 26px", fontSize: 15,
                    background: "transparent", color: "#16181D", border: "1.5px solid #16181D",
                  }}>
                    View packages <ArrowRight size={16} />
                  </button>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <div style={{ display: "flex", gap: 32, marginTop: 56, flexWrap: "wrap" }}>
                  {data.stats.map((s) => (
                    <div key={s.id}>
                      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 26 }}>{s.value}</div>
                      <div style={{ fontSize: 12.5, color: "#8a8a82", fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="hero-cards" style={{
              position: "relative", height: 420,
              transform: `translate(${mouse.x * -10}px, ${mouse.y * -10}px)`,
              transition: "transform 0.3s ease-out",
            }}>
              {data.portfolio.slice(0, 4).map((p, i) => {
                const positions = [
                  { top: "0%", left: "10%", rot: -6 },
                  { top: "8%", left: "48%", rot: 5 },
                  { top: "44%", left: "0%", rot: 4 },
                  { top: "50%", left: "42%", rot: -4 },
                ];
                const pos = positions[i];
                return (
                  <div key={p.id} style={{
                    position: "absolute", top: pos.top, left: pos.left,
                    background: "#fff", borderRadius: 16, padding: 14, boxShadow: "0 16px 40px rgba(22,24,29,0.14)",
                    "--r": `${pos.rot}deg`, animation: `floatCard ${5 + i}s ease-in-out infinite`,
                    animationDelay: `${i * 0.4}s`,
                  }}>
                    <PortfolioArt item={p} size={130} />
                    <div style={{ marginTop: 8, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 13 }}>{p.title}</div>
                    <div style={{ fontSize: 11, color: "#a3a39c", fontFamily: "'JetBrains Mono', monospace" }}>{p.category}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section id="services" style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 24px 100px" }}>
        <SectionHeading
          eyebrow="What we do"
          title="Every kind of mark, made well."
          sub="From a single logo to a full brand system — designed, delivered, and ready to use."
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
          {data.services.map((s, i) => {
            const Icon = ICON_MAP[s.icon] || Sparkles;
            return (
              <Reveal key={s.id} delay={i * 0.08}>
                <div className="svc-card" style={{
                  border: "1px solid #ECE7DA", borderRadius: 16, padding: 26, background: "#fff", height: "100%",
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 10, background: "#16181D",
                    display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18,
                  }}>
                    <Icon size={20} color="#E8A33D" />
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 18, margin: "0 0 8px" }}>{s.title}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.55, color: "#5b5b58", margin: 0 }}>{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ===================== PORTFOLIO ===================== */}
      <section id="work" style={{ position: "relative", padding: "100px 24px", overflow: "hidden", background: "#16181D" }}>
        {hasPortfolioBg && (
          <div style={{
            position: "absolute", inset: 0, zIndex: 0,
            backgroundImage: `linear-gradient(180deg, rgba(22,24,29,0.85), rgba(22,24,29,0.92)), url(${data.brand.portfolioBgImageUrl})`,
            backgroundSize: "cover", backgroundPosition: "center",
          }} />
        )}
        <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
            <SectionHeading
              eyebrow="Selected work"
              title="A few marks from the archive."
              sub="Real client briefs, real deliverables — swap in your own project photos any time from the admin panel."
              light
            />
          </div>
          <Reveal>
            <div style={{ display: "flex", gap: 10, marginBottom: 36, flexWrap: "wrap" }}>
              {categories.map((c) => (
                <button key={c} onClick={() => setActivePortfolioFilter(c)} style={{
                  padding: "8px 16px", borderRadius: 999, border: "1px solid " + (activePortfolioFilter === c ? "#E8A33D" : "rgba(247,244,236,0.25)"),
                  background: activePortfolioFilter === c ? "#E8A33D" : "transparent",
                  color: activePortfolioFilter === c ? "#16181D" : "#F7F4EC",
                  fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer",
                  transition: "background 0.2s ease, border-color 0.2s ease",
                }}>
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
            {filteredPortfolio.map((p, i) => (
              <Reveal key={p.id} delay={(i % 6) * 0.06}>
                <div className="port-card" onClick={() => setLightboxItem(p)} style={{
                  background: "#1F222A", borderRadius: 16, padding: 20, border: "1px solid rgba(247,244,236,0.08)",
                }}>
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
                    <PortfolioArt item={p} size={140} />
                  </div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15.5, color: "#F7F4EC" }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "#E8A33D", fontFamily: "'JetBrains Mono', monospace", marginTop: 4 }}>{p.category}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PACKAGES ===================== */}
      <section id="packages" style={{ maxWidth: 1180, margin: "0 auto", padding: "100px 24px" }}>
        <SectionHeading
          eyebrow="Pricing"
          title="Packages built around what you actually need."
          sub="Every package includes direct communication with your designer and unlimited friendly support."
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 22 }}>
          {data.packages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 0.1}>
              <div className="pkg-card" style={{
                borderRadius: 20, padding: 32, position: "relative", height: "100%",
                background: pkg.highlighted ? "#16181D" : "#fff",
                color: pkg.highlighted ? "#F7F4EC" : "#16181D",
                border: pkg.highlighted ? "1px solid #16181D" : "1px solid #ECE7DA",
                boxShadow: pkg.highlighted ? "0 20px 50px rgba(22,24,29,0.25)" : "none",
              }}>
                {pkg.highlighted && (
                  <div className="glow-dot" style={{
                    position: "absolute", top: -12, left: 32, background: "#E8A33D", color: "#16181D",
                    fontSize: 11.5, fontWeight: 700, padding: "5px 12px", borderRadius: 999,
                    fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.04em",
                  }}>
                    MOST POPULAR
                  </div>
                )}
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 21, margin: "8px 0 6px" }}>{pkg.name}</h3>
                <p style={{ fontSize: 14, color: pkg.highlighted ? "rgba(247,244,236,0.65)" : "#8a8a82", margin: "0 0 22px" }}>{pkg.tagline}</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 26 }}>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 34 }}>{pkg.currency} {pkg.price}</span>
                  <span style={{ fontSize: 13, color: pkg.highlighted ? "rgba(247,244,236,0.5)" : "#a3a39c" }}>/ {pkg.period}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: 28 }}>
                  {pkg.features.map((f, fi) => (
                    <div key={fi} style={{ display: "flex", gap: 9, alignItems: "flex-start", fontSize: 14 }}>
                      <Check size={16} color={pkg.highlighted ? "#E8A33D" : "#5C7A6B"} style={{ flexShrink: 0, marginTop: 1 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <a href={data.brand.facebook} target="_blank" rel="noopener noreferrer" className="cta-btn" style={{
                  display: "block", textAlign: "center", padding: "13px 0", borderRadius: 10,
                  fontWeight: 600, fontSize: 14.5, cursor: "pointer",
                  background: pkg.highlighted ? "#E8A33D" : "#16181D",
                  color: pkg.highlighted ? "#16181D" : "#F7F4EC",
                }}>
                  Choose {pkg.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section id="testimonials" style={{ background: "#EFE9D8", padding: "100px 24px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Client words"
            title="What clients say after delivery."
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {data.testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.1}>
                <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #E2DDCE", height: "100%" }}>
                  <MessageSquareQuote size={22} color="#C45D3E" style={{ marginBottom: 14 }} />
                  <p style={{ fontSize: 15, lineHeight: 1.6, marginBottom: 20, color: "#33332f" }}>"{t.text}"</p>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14.5 }}>{t.name}</div>
                  <div style={{ fontSize: 12.5, color: "#8a8a82" }}>{t.role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CONTACT ===================== */}
      <section id="contact" style={{ maxWidth: 1180, margin: "0 auto", padding: "100px 24px" }}>
        <Reveal>
          <div style={{
            position: "relative", overflow: "hidden", borderRadius: 28, padding: "64px 48px", textAlign: "center",
            display: "flex", flexDirection: "column", alignItems: "center", background: "#16181D",
          }}>
            {hasCtaBg && (
              <div style={{
                position: "absolute", inset: 0, zIndex: 0,
                backgroundImage: `linear-gradient(180deg, rgba(22,24,29,0.82), rgba(22,24,29,0.9)), url(${data.brand.ctaBgImageUrl})`,
                backgroundSize: "cover", backgroundPosition: "center",
              }} />
            )}
            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Eyebrow>Let's start your brand</Eyebrow>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 4.5vw, 44px)",
                fontWeight: 600, color: "#F7F4EC", margin: "0 0 16px", maxWidth: 600, lineHeight: 1.15,
              }}>
                Tell us what you're building. We'll design how it looks.
              </h2>
              <p style={{ color: "rgba(247,244,236,0.65)", fontSize: 16, maxWidth: 480, marginBottom: 36 }}>
                Message us directly on Facebook for the fastest response, or reach out by email or phone.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginBottom: 44 }}>
                <a href={data.brand.facebook} target="_blank" rel="noopener noreferrer" className="cta-btn" style={{
                  ...primaryBtnStyle, background: "#E8A33D", color: "#16181D", padding: "14px 28px", fontSize: 15,
                }}>
                  <Facebook size={16} /> Message us on Facebook
                </a>
              </div>
              <div style={{ display: "flex", gap: 36, flexWrap: "wrap", justifyContent: "center", color: "rgba(247,244,236,0.8)", fontSize: 14 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Mail size={15} /> {data.brand.email}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Phone size={15} /> {data.brand.phone}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}><MapPin size={15} /> {data.brand.location}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer style={{ borderTop: "1px solid #ECE7DA", padding: "32px 24px" }}>
        <div style={{
          maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 16,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <SiteLogo logoUrl={data.brand.logoUrl} size={22} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14.5 }}>{data.brand.name}</span>
          </div>
          <span style={{ fontSize: 12.5, color: "#a3a39c", fontFamily: "'JetBrains Mono', monospace" }}>© {new Date().getFullYear()} · Designed in Dhaka</span>
        </div>
      </footer>

      {/* ===================== ADMIN FAB ===================== */}
      <button
        onClick={() => setAdminOpen(true)}
        className="admin-fab"
        title="Site admin"
        style={{
          position: "fixed", bottom: 24, right: 24, width: 50, height: 50, borderRadius: "50%",
          background: "#16181D", color: "#E8A33D", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 90,
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        <Settings size={20} />
      </button>

      {adminOpen && (
        <AdminPanel
          data={data}
          setData={setData}
          onClose={() => setAdminOpen(false)}
          onSave={handleSave}
          saveStatus={saveStatus}
        />
      )}

      {lightboxItem && (
        <div style={overlayStyle} onClick={() => setLightboxItem(null)}>
          <div style={{ background: "#fff", borderRadius: 20, padding: 32, maxWidth: 360, textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
            <PortfolioArt item={lightboxItem} size={200} />
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 20, margin: "20px 0 4px" }}>{lightboxItem.title}</h3>
            <p style={{ color: "#8a8a82", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>{lightboxItem.category}</p>
            <button onClick={() => setLightboxItem(null)} style={{ ...primaryBtnStyle, marginTop: 16 }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileNav({ open, setOpen, scrollTo, brand }) {
  return (
    <>
      <div style={{
        display: open ? "block" : "none",
        position: "fixed", inset: 0, background: "rgba(22,24,29,0.4)", zIndex: 95,
      }} onClick={() => setOpen(false)} />
      <div style={{
        position: "fixed", top: 0, right: open ? 0 : "-100%", width: "78%", maxWidth: 320,
        height: "100vh", background: "#F7F4EC", zIndex: 96, transition: "right 0.3s ease",
        boxShadow: "-10px 0 30px rgba(0,0,0,0.15)", padding: 28,
      }}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 32 }}>
          <button onClick={() => setOpen(false)} style={iconBtnStyle}><X size={24} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          {["services", "work", "packages", "testimonials", "contact"].map((id) => (
            <span key={id} onClick={() => scrollTo(id)} style={{
              fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 20,
              textTransform: "capitalize", cursor: "pointer",
            }}>
              {id === "work" ? "Our Work" : id}
            </span>
          ))}
          <a href={brand.facebook} target="_blank" rel="noopener noreferrer" style={{ ...primaryBtnStyle, justifyContent: "center", marginTop: 12 }}>
            Get a Quote <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </>
  );
}
