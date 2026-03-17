'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Gamepad2, MessageSquare, Settings, Star, Flame, Sparkles,
  Search, X, Maximize2, Minimize2, ChevronLeft, Send,
  Shield, Eye, EyeOff, Zap, BookOpen, Trophy, Clock,
  Home, Grid3x3, ExternalLink, RefreshCw, Volume2, VolumeX,
  AlertTriangle, Copy, Check, Trash2, Hash
} from 'lucide-react';
import { GAMES, CATEGORIES, INTERSTELLAR_BASE, type Game } from '@/lib/games';
import { CLOAK_PRESETS, applyCloak, type CloakPreset } from '@/lib/cloak';

// ─── Types ─────────────────────────────────────────────────────────────────
interface ChatMessage { role: 'user' | 'assistant'; content: string; id: string; }
type Tab = 'home' | 'games' | 'chat' | 'settings';
type SettingsPanel = 'cloak' | 'panic' | 'about';

// ─── Helpers ────────────────────────────────────────────────────────────────
function uid() { return Math.random().toString(36).slice(2); }

function GameThumb({ game }: { game: Game }) {
  const [err, setErr] = useState(false);
  const icons: Record<string, string> = {
    Action: '⚡', Shooter: '🎯', Racing: '🏎️', Sports: '🏆',
    Strategy: '♟️', Idle: '🍪', Sandbox: '🧱', Multiplayer: '👥', Horror: '👻',
  };
  if (err) {
    return (
      <div className="game-thumb flex flex-col items-center justify-center gap-2"
        style={{ background: `linear-gradient(135deg, ${game.color}22, var(--surface3))` }}>
        <span style={{ fontSize: 40 }}>{icons[game.category] || '🎮'}</span>
        <span style={{ color: game.color, fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 13 }}>{game.category}</span>
      </div>
    );
  }
  return <img src={game.thumb} alt={game.title} className="game-thumb" onError={() => setErr(true)} />;
}

function MarkdownText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div style={{ lineHeight: 1.7 }}>
      {lines.map((line, i) => {
        if (line.startsWith('### ')) return <h4 key={i} style={{ fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 700, color: 'var(--accent)', margin: '10px 0 4px' }}>{line.slice(4)}</h4>;
        if (line.startsWith('## ')) return <h3 key={i} style={{ fontFamily: 'Rajdhani', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '12px 0 4px' }}>{line.slice(3)}</h3>;
        if (line.startsWith('**') && line.endsWith('**')) return <strong key={i} style={{ color: 'var(--text)' }}>{line.slice(2, -2)}</strong>;
        if (line.startsWith('- ') || line.startsWith('• ')) return <div key={i} style={{ paddingLeft: 16, marginBottom: 2 }}>• {line.slice(2)}</div>;
        if (line.match(/^\d+\. /)) return <div key={i} style={{ paddingLeft: 16, marginBottom: 2 }}>{line}</div>;
        if (line.startsWith('```')) return null;
        if (line === '') return <br key={i} />;
        // inline bold
        const parts = line.split(/\*\*(.*?)\*\*/g);
        return (
          <span key={i}>
            {parts.map((p, j) => j % 2 === 1 ? <strong key={j} style={{ color: 'var(--text)' }}>{p}</strong> : p)}
            {i < lines.length - 1 && <br />}
          </span>
        );
      })}
    </div>
  );
}

// ─── Sub-views ──────────────────────────────────────────────────────────────

function HomeView({ setTab, setActiveGame }: { setTab: (t: Tab) => void; setActiveGame: (g: Game) => void }) {
  const featured = GAMES.filter(g => g.featured).slice(0, 4);
  const hot = GAMES.filter(g => g.hot).slice(0, 6);
  return (
    <div style={{ padding: '28px 32px', height: '100%', overflowY: 'auto' }}>
      {/* Hero */}
      <div className="stagger-1" style={{
        borderRadius: 20, padding: '32px 36px', marginBottom: 32,
        background: 'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(124,58,237,0.08) 100%)',
        border: '1px solid rgba(0,212,255,0.15)', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.12), transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: -40, left: '40%', width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1), transparent 70%)' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <Zap size={18} color="var(--accent)" />
            <span className="badge badge-cyan">Live</span>
            <span style={{ color: 'var(--text2)', fontSize: 13 }}>{GAMES.length} games available</span>
          </div>
          <h1 className="font-display" style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.15, marginBottom: 10 }}>
            Play Anything.<br />
            <span style={{ color: 'var(--accent)' }}>Anywhere.</span>
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: 15, marginBottom: 22, maxWidth: 480 }}>
            Instant unblocked games powered by the Interstellar network. Plus an AI tutor for homework help.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setTab('games')}>
              <Gamepad2 size={16} /> Browse Games
            </button>
            <button className="btn btn-ghost" onClick={() => setTab('chat')}>
              <MessageSquare size={16} /> AI Tutor
            </button>
          </div>
        </div>
      </div>

      {/* Featured */}
      <div className="stagger-2" style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Star size={16} color="var(--accent4)" />
          <span className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>Featured Games</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
          {featured.map(g => (
            <div key={g.id} className="game-card" onClick={() => setActiveGame(g)}>
              <GameThumb game={g} />
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{g.title}</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className="badge badge-cyan">{g.category}</span>
                  {g.hot && <span className="badge badge-yellow">🔥 Hot</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hot right now */}
      <div className="stagger-3">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Flame size={16} color="#f97316" />
          <span className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>Hot Right Now</span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {hot.map(g => (
            <button key={g.id} className="btn btn-ghost" onClick={() => setActiveGame(g)} style={{ fontSize: 13 }}>
              <Gamepad2 size={13} /> {g.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function GamesView({ setActiveGame }: { setActiveGame: (g: Game) => void }) {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');

  const filtered = GAMES.filter(g => {
    const matchCat = cat === 'All' ? true : cat === 'Featured' ? g.featured : g.category === cat;
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.tags.some(t => t.includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top bar */}
      <div style={{ padding: '20px 24px 0', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input className="input" style={{ paddingLeft: 36 }} placeholder="Search games…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <span style={{ color: 'var(--text2)', fontSize: 13, whiteSpace: 'nowrap' }}>{filtered.length} games</span>
        </div>
        {/* Category pills */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 12 }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: '5px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600, cursor: 'pointer',
              border: '1px solid', transition: 'all 0.15s', whiteSpace: 'nowrap',
              background: cat === c ? 'rgba(0,212,255,0.12)' : 'transparent',
              borderColor: cat === c ? 'rgba(0,212,255,0.35)' : 'var(--border)',
              color: cat === c ? 'var(--accent)' : 'var(--text2)',
            }}>{c}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 24px 24px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--muted)', paddingTop: 60 }}>
            <Gamepad2 size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <p>No games found</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: 14 }}>
            {filtered.map((g, i) => (
              <div key={g.id} className="game-card" onClick={() => setActiveGame(g)} style={{ animationDelay: `${i * 0.03}s` }}>
                <GameThumb game={g} />
                <div style={{ padding: '10px 12px' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 5 }}>{g.title}</div>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    <span className="badge badge-cyan">{g.category}</span>
                    {g.hot && <span className="badge badge-yellow">🔥</span>}
                    {g.isNew && <span className="badge badge-green">New</span>}
                  </div>
                  <div style={{ marginTop: 6, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {g.tags.slice(0, 2).map(t => (
                      <span key={t} style={{ fontSize: 11, color: 'var(--muted)', background: 'rgba(255,255,255,0.04)', padding: '1px 6px', borderRadius: 4 }}>#{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function GamePlayer({ game, onClose }: { game: Game; onClose: () => void }) {
  const [full, setFull] = useState(false);
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // Interstellar CDN URL
  const src = `${INTERSTELLAR_BASE}${game.path}`;

  useEffect(() => { setLoading(true); }, [game.id]);

  return (
    <div className="fade-in" style={{
      position: 'fixed', inset: full ? 0 : undefined,
      ...(full ? {} : { position: 'absolute' as const, inset: 0 }),
      zIndex: 50, background: 'var(--bg)', display: 'flex', flexDirection: 'column',
    }}>
      {/* Toolbar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
        borderBottom: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0,
      }}>
        <button className="btn btn-ghost" style={{ padding: '6px 10px' }} onClick={onClose}>
          <ChevronLeft size={15} /> Back
        </button>
        <div style={{
          flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
          borderRadius: 8, padding: '6px 12px', fontSize: 13, color: 'var(--muted)',
          fontFamily: 'JetBrains Mono', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>{src}</div>
        <button className="btn btn-ghost" style={{ padding: '6px 10px' }} onClick={() => iframeRef.current?.contentWindow?.location.reload()}>
          <RefreshCw size={14} />
        </button>
        <button className="btn btn-ghost" style={{ padding: '6px 10px' }} onClick={() => setFull(f => !f)}>
          {full ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
        <a href={src} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ padding: '6px 10px' }}>
          <ExternalLink size={14} />
        </a>
      </div>

      {/* iframe */}
      <div style={{ flex: 1, position: 'relative' }}>
        {loading && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, zIndex: 2, background: 'var(--bg)' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', border: '3px solid var(--border)', borderTopColor: 'var(--accent)', animation: 'spin 0.8s linear infinite' }} />
            <p style={{ color: 'var(--text2)', fontSize: 14 }}>Loading {game.title}…</p>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        )}
        <iframe
          ref={iframeRef}
          src={src}
          title={game.title}
          onLoad={() => setLoading(false)}
          style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
          allow="fullscreen; autoplay"
          allowFullScreen
        />
      </div>
    </div>
  );
}

function ChatView() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', id: uid(), content: "Hey! I'm StudyBot 🤖 — your AI tutor. I can help with math, science, history, English, coding, and any other school subject. What are you working on?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    const userMsg: ChatMessage = { role: 'user', id: uid(), content: text };
    setMessages(p => [...p, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      setMessages(p => [...p, { role: 'assistant', id: uid(), content: data.message || 'Sorry, something went wrong.' }]);
    } catch {
      setMessages(p => [...p, { role: 'assistant', id: uid(), content: 'Connection error. Please try again.' }]);
    }
    setLoading(false);
  }, [input, loading, messages]);

  const copyMsg = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(id);
    setTimeout(() => setCopied(''), 1500);
  };

  const quickPrompts = [
    '📐 Solve a math problem', '📖 Explain a concept', '✍️ Review my essay',
    '🔬 Science homework help', '📚 Summarize a topic', '💻 Debug my code',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--accent), var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🤖</div>
        <div>
          <div className="font-display" style={{ fontSize: 16, fontWeight: 700 }}>StudyBot AI</div>
          <div style={{ fontSize: 12, color: 'var(--accent3)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent3)', display: 'inline-block' }} />
            Online — ready to help
          </div>
        </div>
        <button className="btn btn-ghost" style={{ marginLeft: 'auto', padding: '6px 10px', fontSize: 12 }} onClick={() => setMessages([{ role: 'assistant', id: uid(), content: "Chat cleared! What can I help you with?" }])}>
          <Trash2 size={13} /> Clear
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {messages.map(m => (
          <div key={m.id} className="msg-in" style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
            {m.role === 'assistant' && (
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent), var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>🤖</div>
            )}
            <div style={{
              maxWidth: '78%', padding: '12px 14px', borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
              background: m.role === 'user' ? 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(124,58,237,0.1))' : 'var(--surface2)',
              border: `1px solid ${m.role === 'user' ? 'rgba(0,212,255,0.2)' : 'var(--border)'}`,
              fontSize: 14, lineHeight: 1.65, color: 'var(--text)', position: 'relative',
            }}>
              {m.role === 'assistant' ? <MarkdownText text={m.content} /> : m.content}
              <button onClick={() => copyMsg(m.id, m.content)} style={{ position: 'absolute', top: 6, right: 6, background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: 5, padding: '3px 5px', cursor: 'pointer', color: 'var(--muted)', opacity: 0, transition: 'opacity 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')} onMouseLeave={e => (e.currentTarget.style.opacity = '0')}>
                {copied === m.id ? <Check size={12} color="var(--accent3)" /> : <Copy size={12} />}
              </button>
            </div>
          </div>
        ))}
        {loading && (
          <div className="msg-in" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent), var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🤖</div>
            <div style={{ padding: '14px 18px', borderRadius: '14px 14px 14px 4px', background: 'var(--surface2)', border: '1px solid var(--border)' }}>
              <div className="typing"><span /><span /><span /></div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {messages.length === 1 && (
        <div style={{ padding: '0 24px 12px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {quickPrompts.map(p => (
            <button key={p} className="btn btn-ghost" style={{ fontSize: 12, padding: '5px 11px' }} onClick={() => { setInput(p.slice(2)); inputRef.current?.focus(); }}>
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: '12px 24px 20px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <textarea
            ref={inputRef}
            className="input"
            style={{ resize: 'none', minHeight: 44, maxHeight: 140, lineHeight: 1.5, paddingTop: 10, paddingBottom: 10 }}
            placeholder="Ask anything about school…"
            value={input}
            rows={1}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            onInput={e => {
              const t = e.currentTarget;
              t.style.height = 'auto';
              t.style.height = Math.min(t.scrollHeight, 140) + 'px';
            }}
          />
          <button className="btn btn-primary" style={{ padding: '11px 16px', flexShrink: 0, alignSelf: 'flex-end' }} onClick={send} disabled={!input.trim() || loading}>
            <Send size={15} />
          </button>
        </div>
        <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6 }}>Enter to send · Shift+Enter for newline</p>
      </div>
    </div>
  );
}

function SettingsView({ activeCloak, setActiveCloak }: { activeCloak: CloakPreset; setActiveCloak: (p: CloakPreset) => void }) {
  const [panel, setPanel] = useState<SettingsPanel>('cloak');
  const [panicKey, setPanicKey] = useState('`');
  const [panicUrl, setPanicUrl] = useState('https://google.com');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('nexus_panic_key');
    if (stored) setPanicKey(stored);
    const storedUrl = localStorage.getItem('nexus_panic_url');
    if (storedUrl) setPanicUrl(storedUrl);
  }, []);

  const savePanic = () => {
    localStorage.setItem('nexus_panic_key', panicKey);
    localStorage.setItem('nexus_panic_url', panicUrl);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ display: 'flex', height: '100%' }}>
      {/* Settings sidebar */}
      <div style={{ width: 200, borderRight: '1px solid var(--border)', padding: '20px 12px', flexShrink: 0 }}>
        <p className="font-display" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10, paddingLeft: 4 }}>Settings</p>
        {(['cloak', 'panic', 'about'] as SettingsPanel[]).map(p => (
          <button key={p} className={`nav-item ${panel === p ? 'active' : ''}`} onClick={() => setPanel(p)}>
            {p === 'cloak' && <Eye size={15} />}
            {p === 'panic' && <AlertTriangle size={15} />}
            {p === 'about' && <Hash size={15} />}
            {p === 'cloak' ? 'Tab Cloaking' : p === 'panic' ? 'Panic Mode' : 'About'}
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
        {panel === 'cloak' && (
          <div>
            <h2 className="font-display" style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Tab Cloaking</h2>
            <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 22 }}>Disguise the browser tab title and favicon to look like another website.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
              {CLOAK_PRESETS.map(preset => (
                <div key={preset.id} className={`cloak-option ${activeCloak.id === preset.id ? 'selected' : ''}`} onClick={() => { setActiveCloak(preset); applyCloak(preset); localStorage.setItem('nexus_cloak', JSON.stringify(preset)); }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img src={preset.favicon} alt="" style={{ width: 18, height: 18, borderRadius: 3, objectFit: 'contain' }} onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{preset.name}</div>
                      {preset.url && <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'JetBrains Mono' }}>{preset.url}</div>}
                    </div>
                    {activeCloak.id === preset.id && <Check size={14} color="var(--accent)" style={{ marginLeft: 'auto' }} />}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, padding: '14px 16px', borderRadius: 12, background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.1)' }}>
              <p style={{ fontSize: 13, color: 'var(--text2)' }}>⚡ Currently cloaked as: <strong style={{ color: 'var(--accent)' }}>{activeCloak.name}</strong></p>
            </div>
          </div>
        )}

        {panel === 'panic' && (
          <div>
            <h2 className="font-display" style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Panic Mode</h2>
            <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 22 }}>Press the panic key to instantly redirect your tab to a safe page.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 440 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: 'var(--text2)' }}>Panic Key</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['`', 'Escape', 'F1', 'F2'].map(k => (
                    <button key={k} onClick={() => setPanicKey(k)} style={{
                      padding: '8px 16px', borderRadius: 8, border: '1px solid', cursor: 'pointer', fontFamily: 'JetBrains Mono', fontSize: 13, transition: 'all 0.15s',
                      background: panicKey === k ? 'rgba(0,212,255,0.12)' : 'var(--surface2)',
                      borderColor: panicKey === k ? 'rgba(0,212,255,0.35)' : 'var(--border)',
                      color: panicKey === k ? 'var(--accent)' : 'var(--text2)',
                    }}>{k}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: 'var(--text2)' }}>Redirect URL</label>
                <input className="input" value={panicUrl} onChange={e => setPanicUrl(e.target.value)} placeholder="https://google.com" />
              </div>
              <button className="btn btn-primary" style={{ width: 'fit-content' }} onClick={savePanic}>
                {saved ? <><Check size={14} /> Saved!</> : 'Save Settings'}
              </button>
            </div>
            <div style={{ marginTop: 24, padding: '14px 16px', borderRadius: 12, background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}>
              <p style={{ fontSize: 13, color: 'var(--text2)' }}>🚨 Panic key: <strong style={{ color: 'var(--danger)', fontFamily: 'JetBrains Mono' }}>{panicKey}</strong> → redirects to <strong>{panicUrl}</strong></p>
            </div>
          </div>
        )}

        {panel === 'about' && (
          <div>
            <h2 className="font-display" style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>About NexusHub</h2>
            <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 22 }}>The ultimate unblocked gaming platform with a built-in AI study assistant.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['🎮 Games', `${GAMES.length} games via Interstellar network`],
                ['🤖 AI Tutor', 'Powered by Claude — helps with all school subjects'],
                ['🎭 Tab Cloaking', `${CLOAK_PRESETS.length - 1} disguise presets`],
                ['🚨 Panic Mode', 'Instant redirect with one keypress'],
                ['⚡ Network', 'Interstellar CDN for fast, unblocked access'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', borderRadius: 10, background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{k}</span>
                  <span style={{ color: 'var(--text2)', fontSize: 13 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main App ───────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [activeCloak, setActiveCloak] = useState<CloakPreset>(CLOAK_PRESETS[0]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Load saved cloak & panic key
  useEffect(() => {
    const saved = localStorage.getItem('nexus_cloak');
    if (saved) { const p = JSON.parse(saved); setActiveCloak(p); applyCloak(p); }

    const panicKey = localStorage.getItem('nexus_panic_key') || '`';
    const panicUrl = localStorage.getItem('nexus_panic_url') || 'https://google.com';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === panicKey || (panicKey === 'Escape' && e.key === 'Escape') || (panicKey === 'F1' && e.key === 'F1') || (panicKey === 'F2' && e.key === 'F2')) {
        if (panicKey !== 'Escape' || (panicKey === 'Escape' && !activeGame)) return;
        window.location.replace(panicUrl);
      }
      if (e.key === panicKey && panicKey === '`') window.location.replace(panicUrl);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeGame]);

  const navItems = [
    { id: 'home' as Tab, label: 'Home', icon: <Home size={16} /> },
    { id: 'games' as Tab, label: 'Games', icon: <Gamepad2 size={16} />, badge: `${GAMES.length}` },
    { id: 'chat' as Tab, label: 'AI Tutor', icon: <MessageSquare size={16} />, badge: 'AI' },
    { id: 'settings' as Tab, label: 'Settings', icon: <Settings size={16} /> },
  ];

  return (
    <div className="bg-grid" style={{ height: '100vh', display: 'flex', overflow: 'hidden', position: 'relative' }}>
      {/* Background glow spots */}
      <div className="glow-spot" style={{ top: '-10%', left: '-5%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,212,255,1), transparent)' }} />
      <div className="glow-spot" style={{ bottom: '-10%', right: '10%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(124,58,237,1), transparent)' }} />

      {/* Sidebar */}
      <aside style={{
        width: sidebarCollapsed ? 56 : 220,
        flexShrink: 0,
        borderRight: '1px solid var(--border)',
        background: 'rgba(10,14,26,0.95)',
        backdropFilter: 'blur(20px)',
        display: 'flex', flexDirection: 'column',
        padding: '16px 10px',
        transition: 'width 0.25s ease',
        overflow: 'hidden',
        zIndex: 10,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 4px 20px', borderBottom: '1px solid var(--border)', marginBottom: 16 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10, flexShrink: 0,
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={18} color="#050a14" />
          </div>
          {!sidebarCollapsed && (
            <div>
              <div className="font-display" style={{ fontSize: 17, fontWeight: 700, lineHeight: 1 }}>NexusHub</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>Unblocked</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
          {navItems.map(item => (
            <button key={item.id} className={`nav-item ${tab === item.id ? 'active' : ''}`} onClick={() => { setTab(item.id); setActiveGame(null); }}
              style={{ justifyContent: sidebarCollapsed ? 'center' : 'flex-start', padding: sidebarCollapsed ? '9px' : '9px 12px' }}>
              {item.icon}
              {!sidebarCollapsed && <span style={{ flex: 1 }}>{item.label}</span>}
              {!sidebarCollapsed && item.badge && (
                <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 999, background: tab === item.id ? 'rgba(0,212,255,0.2)' : 'rgba(255,255,255,0.07)', color: tab === item.id ? 'var(--accent)' : 'var(--muted)' }}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Cloak indicator */}
        {!sidebarCollapsed && activeCloak.id !== 'none' && (
          <div style={{ marginBottom: 10, padding: '8px 10px', borderRadius: 8, background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.1)' }}>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 3, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 700 }}>Cloaked as</div>
            <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{activeCloak.name}</div>
          </div>
        )}

        {/* Collapse toggle */}
        <button className="btn btn-ghost" style={{ padding: '7px', justifyContent: 'center' }} onClick={() => setSidebarCollapsed(s => !s)}>
          <ChevronLeft size={15} style={{ transform: sidebarCollapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s' }} />
        </button>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
        {/* Game player overlay */}
        {activeGame && <GamePlayer game={activeGame} onClose={() => setActiveGame(null)} />}

        {/* Views */}
        {tab === 'home' && <HomeView setTab={setTab} setActiveGame={g => { setActiveGame(g); setTab('games'); }} />}
        {tab === 'games' && !activeGame && <GamesView setActiveGame={setActiveGame} />}
        {tab === 'chat' && <ChatView />}
        {tab === 'settings' && <SettingsView activeCloak={activeCloak} setActiveCloak={setActiveCloak} />}
      </main>
    </div>
  );
}
