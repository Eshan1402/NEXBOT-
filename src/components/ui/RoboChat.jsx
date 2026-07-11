import { useState, useEffect, useRef } from 'react';

/* ─── knowledge base ─────────────────────────────────────────── */
const KB = [
  {
    patterns: ['hello', 'hi', 'hey', 'greetings', 'sup', 'yo'],
    reply: "Hey there! 👋 I'm NX-7, your intelligent NexBot assistant. Ask me anything about our robotics, AI systems, or products!",
  },
  {
    patterns: ['product', 'products', 'robot', 'robots', 'model', 'models', 'lineup'],
    reply: "Our current lineup includes:\n• **NX-7 Scout** — autonomous navigation bot\n• **NX-12 Forge** — industrial fabrication arm\n• **NX-3 Aria** — social companion AI\n• **NX-20 Atlas** — heavy-duty exo-suit\n\nWhich one interests you?",
  },
  {
    patterns: ['nx-7', 'scout', 'navigation', 'autonomous'],
    reply: "**NX-7 Scout** is our flagship autonomous navigation bot. It features 360° LIDAR, real-time obstacle mapping, and 48-hour battery life. Ideal for search-and-rescue and exploration missions.",
  },
  {
    patterns: ['nx-12', 'forge', 'industrial', 'arm', 'fabrication'],
    reply: "**NX-12 Forge** is our industrial fabrication arm with sub-millimetre precision (±0.01 mm), 6-axis articulation, and AI-guided quality control. Perfect for advanced manufacturing environments.",
  },
  {
    patterns: ['nx-3', 'aria', 'companion', 'social', 'chat'],
    reply: "**NX-3 Aria** is our social companion AI — capable of natural language understanding in 40+ languages, emotion recognition via facial analysis, and real-time adaptive responses. Your perfect AI partner.",
  },
  {
    patterns: ['nx-20', 'atlas', 'exo', 'suit', 'heavy'],
    reply: "**NX-20 Atlas** is our heavy-duty exo-suit, amplifying human strength by 10×. Built with carbon-titanium alloy, it offers 12 hours of powered operation and military-grade hydraulic actuators.",
  },
  {
    patterns: ['price', 'cost', 'buy', 'purchase', 'order', 'pricing'],
    reply: "Pricing varies by model and configuration. Please visit our Contact section or email sales@nexbot.io for a custom quote. Enterprise and volume discounts are available!",
  },
  {
    patterns: ['ai', 'artificial intelligence', 'machine learning', 'neural', 'brain'],
    reply: "Every NexBot device runs our proprietary **NeuroCore™** AI — a hybrid edge-cloud architecture with real-time learning, 120 TOPS of on-device compute, and full privacy-first offline mode.",
  },
  {
    patterns: ['battery', 'power', 'charge', 'energy'],
    reply: "NexBot devices are powered by solid-state lithium arrays:\n• NX-7 Scout — 48 hours\n• NX-12 Forge — continuous AC/DC\n• NX-3 Aria — 72 hours standby\n• NX-20 Atlas — 12 hours active",
  },
  {
    patterns: ['safety', 'safe', 'secure', 'security'],
    reply: "Safety is our #1 priority. All NexBot units feature:\n✦ Redundant collision avoidance\n✦ Hardware kill-switch\n✦ AES-256 encrypted comms\n✦ ISO 10218 robot safety certification",
  },
  {
    patterns: ['warranty', 'support', 'repair', 'service'],
    reply: "All NexBot products come with a **3-year warranty** and 24/7 remote diagnostics. On-site service is available in 40+ countries within 48 hours.",
  },
  {
    patterns: ['shipping', 'deliver', 'delivery', 'ship'],
    reply: "We ship globally from our three fulfilment centres (US, EU, APAC). Standard delivery is 5–10 business days; expedited options are available at checkout.",
  },
  {
    patterns: ['contact', 'reach', 'email', 'phone', 'call'],
    reply: "You can reach us:\n📧 hello@nexbot.io\n📞 +1 (888) NX-BOT-1\n🌐 Or use the Contact form below on this page!",
  },
  {
    patterns: ['about', 'company', 'nexbot', 'who', 'founded'],
    reply: "NexBot was founded in 2019 by a team of MIT and Stanford engineers with a mission to make intelligent robotics accessible to everyone. We've shipped 50 000+ units across 40+ countries.",
  },
  {
    patterns: ['bye', 'goodbye', 'later', 'cya', 'see ya'],
    reply: "Goodbye! 👋 Feel free to chat again anytime. NX-7 is always online. 🤖",
  },
  {
    patterns: ['thank', 'thanks', 'thx', 'ty'],
    reply: "You're welcome! Is there anything else I can help you with? 😊",
  },
  {
    patterns: ['help', 'what can you do', 'capabilities', 'features'],
    reply: "I can help you with:\n• Product information & specs\n• Pricing & purchasing\n• Technical support\n• Shipping & warranty\n• Company info\n\nJust ask me anything!",
  },
];

const SUGGESTED = [
  'Tell me about your products',
  'What AI does NexBot use?',
  'How long is the battery?',
  'Contact info',
];

function getBotReply(userMsg) {
  const lower = userMsg.toLowerCase();
  for (const entry of KB) {
    if (entry.patterns.some((p) => lower.includes(p))) {
      return entry.reply;
    }
  }
  return "Hmm, I don't have a specific answer for that yet. 🤔 Try asking about our **products**, **pricing**, **AI technology**, or **support**. You can also reach us at hello@nexbot.io!";
}

/* ─── Typing bubble ─────────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="robo-msg robo-msg--bot">
      <div className="robo-avatar-sm">
        <RobotIcon size={14} />
      </div>
      <div className="robo-bubble robo-bubble--bot robo-typing">
        <span /><span /><span />
      </div>
    </div>
  );
}

/* ─── SVG icons ─────────────────────────────────────────────── */
function RobotIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M12 2v4M9 11V8a3 3 0 0 1 6 0v3" />
      <circle cx="9" cy="15" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="15" cy="15" r="1.5" fill="currentColor" stroke="none" />
      <path d="M9 19h6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2 11 13M22 2 15 22l-4-9-9-4 20-7z" />
    </svg>
  );
}

function MinimizeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 12h14" />
    </svg>
  );
}

/* ─── Render bold markdown ─────────────────────────────────── */
function FormattedText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/* ─── Main component ─────────────────────────────────────────── */
export default function RoboChat() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 0,
      from: 'bot',
      text: "Hello! I'm **NX-7**, your intelligent NexBot assistant. 🤖\n\nHow can I help you today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [pulse, setPulse] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  /* scroll to bottom on new message */
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  /* focus input when chat opens */
  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open, minimized]);

  /* pulse the button after 3 s to draw attention */
  useEffect(() => {
    const t = setTimeout(() => setPulse(true), 3000);
    return () => clearTimeout(t);
  }, []);

  function sendMessage(text) {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    const userMsg = { id: Date.now(), from: 'user', text: msg };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    const delay = 800 + Math.random() * 600;
    setTimeout(() => {
      const reply = getBotReply(msg);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: 'bot', text: reply },
      ]);
    }, delay);
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  const showChat = open && !minimized;

  return (
    <>
      {/* ── Floating trigger button ───────────────────────── */}
      <button
        id="robo-chat-trigger"
        className={`robo-trigger ${pulse ? 'robo-trigger--pulse' : ''} ${open ? 'robo-trigger--active' : ''}`}
        onClick={() => {
          if (!open) { setOpen(true); setMinimized(false); }
          else setMinimized((m) => !m);
          setPulse(false);
        }}
        aria-label="Open NexBot chat assistant"
      >
        <div className="robo-trigger-icon">
          <RobotIcon size={24} />
        </div>
        {!open && (
          <div className="robo-trigger-badge">AI</div>
        )}
        <div className="robo-trigger-ring" />
        <div className="robo-trigger-ring robo-trigger-ring--2" />
      </button>

      {/* ── Chat window ──────────────────────────────────── */}
      <div className={`robo-window ${showChat ? 'robo-window--open' : ''}`} role="dialog" aria-label="NexBot AI Chat">

        {/* Header */}
        <div className="robo-header">
          <div className="robo-header-left">
            <div className="robo-header-avatar">
              <RobotIcon size={18} />
              <span className="robo-status-dot" />
            </div>
            <div>
              <div className="robo-header-name">NX-7 Assistant</div>
              <div className="robo-header-status">Online · AI-powered</div>
            </div>
          </div>
          <div className="robo-header-actions">
            <button
              className="robo-icon-btn"
              onClick={() => setMinimized(true)}
              aria-label="Minimize"
            ><MinimizeIcon /></button>
            <button
              className="robo-icon-btn"
              onClick={() => setOpen(false)}
              aria-label="Close"
            ><CloseIcon /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="robo-messages" id="robo-messages-list">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`robo-msg robo-msg--${msg.from}`}
            >
              {msg.from === 'bot' && (
                <div className="robo-avatar-sm">
                  <RobotIcon size={14} />
                </div>
              )}
              <div className={`robo-bubble robo-bubble--${msg.from}`}>
                {msg.text.split('\n').map((line, i) => (
                  <p key={i} style={{ margin: i > 0 ? '4px 0 0' : 0 }}>
                    <FormattedText text={line} />
                  </p>
                ))}
              </div>
            </div>
          ))}
          {typing && <TypingIndicator />}
          <div ref={endRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <div className="robo-suggestions">
            {SUGGESTED.map((s) => (
              <button key={s} className="robo-chip" onClick={() => sendMessage(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="robo-input-wrap">
          <input
            ref={inputRef}
            id="robo-chat-input"
            className="robo-input"
            type="text"
            placeholder="Ask me anything…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            autoComplete="off"
          />
          <button
            id="robo-chat-send"
            className="robo-send-btn"
            onClick={() => sendMessage()}
            disabled={!input.trim()}
            aria-label="Send message"
          >
            <SendIcon />
          </button>
        </div>

        {/* Footer */}
        <div className="robo-footer">
          <span className="robo-footer-text">Powered by NexBot NeuroCore™ AI</span>
        </div>
      </div>
    </>
  );
}
