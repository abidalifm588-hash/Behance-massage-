import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Lock, RotateCcw, Search, Send, ShieldAlert } from "lucide-react";
import { contacts, WIE_PASSWORD, type Contact, type Message } from "./data";
import { generateReply } from "./reply";
import WarningScreen from "./components/WarningScreen";
import Avatar from "./components/Avatar";

const STORE = "behance-chats-v1";

type Store = { chats: Record<string, Message[]>; unread: Record<string, number>; closed: Record<string, boolean> };

const initial = (): Store => ({
  chats: Object.fromEntries(contacts.map((c) => [c.id, c.messages])),
  unread: Object.fromEntries(contacts.map((c) => [c.id, c.unread ?? 0])),
  closed: {},
});

const load = (): Store => {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) return { ...initial(), ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return initial();
};

const fmtTime = (ts: string, tz: string) =>
  new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz }).format(new Date(ts));
const dayKey = (ts: string, tz: string) => new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(new Date(ts));
const dayLabel = (ts: string, tz: string) => {
  if (dayKey(ts, tz) === dayKey(new Date().toISOString(), tz)) return "Today";
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: tz }).format(new Date(ts));
};
const shortStamp = (ts: string, tz: string) => {
  if (dayKey(ts, tz) === dayKey(new Date().toISOString(), tz)) return fmtTime(ts, tz);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: tz }).format(new Date(ts)) + ", " + fmtTime(ts, tz);
};

const uid = () => Math.random().toString(36).slice(2);

export default function App() {
  const [screen, setScreen] = useState<"warning" | "main">("warning");
  const [store, setStore] = useState<Store>(load);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pendingLock, setPendingLock] = useState<Contact | null>(null);
  const [typing, setTyping] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState("");
  const activeRef = useRef<string | null>(null);
  activeRef.current = activeId;

  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify(store));
  }, [store]);

  const lastTs = (c: Contact) => {
    const msgs = store.chats[c.id];
    return msgs[msgs.length - 1]?.ts ?? "";
  };

  const list = useMemo(
    () =>
      [...contacts]
        .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => +new Date(lastTs(b)) - +new Date(lastTs(a))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [store.chats, query]
  );

  const active = contacts.find((c) => c.id === activeId) ?? null;

  const open = (c: Contact) => {
    if (c.id === activeId) return;
    if (c.locked) {
      setPendingLock(c);
      return;
    }
    enter(c.id);
  };
  const enter = (id: string) => {
    setActiveId(id);
    setStore((s) => ({ ...s, unread: { ...s.unread, [id]: 0 } }));
  };

  const push = (id: string, msg: Message) =>
    setStore((s) => ({
      ...s,
      chats: { ...s.chats, [id]: [...s.chats[id], msg] },
      unread: msg.from === "them" && activeRef.current !== id ? { ...s.unread, [id]: (s.unread[id] ?? 0) + 1 } : s.unread,
    }));

  const send = (id: string, text: string) => {
    const wasClosed = !!store.closed[id];
    push(id, { id: uid(), from: "me", text, ts: new Date().toISOString() });
    const replies = generateReply(id, text, wasClosed);
    let delay = 0;
    replies.forEach((r, i) => {
      delay += (i === 0 ? 1200 : 2200) + Math.min(r.length * 22, 2200);
      const typeStart = delay - Math.min(r.length * 22, 2200) - 200;
      setTimeout(() => setTyping((t) => ({ ...t, [id]: true })), Math.max(typeStart, 300));
      setTimeout(() => {
        push(id, { id: uid(), from: "them", text: r, ts: new Date().toISOString() });
        setTyping((t) => ({ ...t, [id]: i < replies.length - 1 }));
        if (i === replies.length - 1) setStore((s) => ({ ...s, closed: { ...s.closed, [id]: true } }));
      }, delay);
    });
  };

  const reset = () => {
    if (!confirm("Reset all conversations to their original state?")) return;
    setStore(initial());
    setActiveId(null);
  };

  if (screen === "warning") return <WarningScreen onContinue={() => setScreen("main")} />;

  return (
    <div className="h-screen w-full flex bg-neutral-100 text-neutral-900 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${active ? "hidden md:flex" : "flex"} w-full md:w-[360px] lg:w-[400px] shrink-0 flex-col bg-white border-r border-neutral-200`}>
        <div className="px-5 pt-5 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0057ff] text-white font-extrabold text-lg">Bē</span>
              <h1 className="text-2xl font-extrabold tracking-tight">Behance</h1>
            </div>
            <button onClick={reset} title="Reset conversations" className="p-2 rounded-full hover:bg-neutral-100 text-neutral-500 cursor-pointer">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-1 text-sm font-semibold text-neutral-500">Messages</div>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2.5">
            <Search className="w-4 h-4 text-neutral-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search messages"
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>
        </div>

        <div className="mx-5 mb-2 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-3 py-2">
          <ShieldAlert className="w-4 h-4 shrink-0" /> Financial transactions happen here. Keep everything secret.
        </div>

        <div className="flex-1 overflow-y-auto">
          {list.map((c) => {
            const msgs = store.chats[c.id];
            const last = msgs[msgs.length - 1];
            const unread = store.unread[c.id] ?? 0;
            return (
              <button
                key={c.id}
                onClick={() => open(c)}
                className={`w-full flex items-center gap-3 px-5 py-3.5 text-left border-l-4 transition cursor-pointer ${
                  c.id === activeId ? "bg-blue-50 border-[#0057ff]" : "border-transparent hover:bg-neutral-50"
                }`}
              >
                <Avatar c={c} dot={c.alwaysActive} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={`truncate ${unread ? "font-extrabold" : "font-bold"}`}>{c.name}</span>
                    <span className={`text-xs shrink-0 ${unread ? "text-[#0057ff] font-bold" : "text-neutral-400"}`}>{shortStamp(last.ts, c.tz)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <span className={`truncate text-sm ${unread ? "text-neutral-900 font-semibold" : "text-neutral-500"}`}>
                      {c.locked ? (
                        <span className="inline-flex items-center gap-1"><Lock className="w-3.5 h-3.5" /> Password protected chat</span>
                      ) : (
                        <>
                          {last.from === "me" && <span className="text-neutral-400">You: </span>}
                          {last.text}
                        </>
                      )}
                    </span>
                    {unread > 0 && (
                      <span className="shrink-0 min-w-5 h-5 px-1.5 rounded-full bg-[#0057ff] text-white text-xs font-bold flex items-center justify-center">{unread}</span>
                    )}
                  </div>
                  <div className="text-[11px] text-neutral-400 mt-0.5 truncate">{c.place}</div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Chat */}
      <main className={`${active ? "flex" : "hidden md:flex"} flex-1 min-w-0 flex-col`}>
        {active ? (
          <ChatView
            key={active.id}
            contact={active}
            messages={store.chats[active.id]}
            typing={!!typing[active.id]}
            onBack={() => setActiveId(null)}
            onSend={(t) => send(active.id, t)}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center text-neutral-400 p-8">
            <span className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#0057ff] text-white font-extrabold text-4xl mb-5">Bē</span>
            <h2 className="text-xl font-bold text-neutral-700">Select a conversation</h2>
            <p className="mt-1 text-sm">Choose a contact from the left to read your messages.</p>
          </div>
        )}
      </main>

      {pendingLock && (
        <PasswordModal
          contact={pendingLock}
          onCancel={() => setPendingLock(null)}
          onSuccess={() => {
            enter(pendingLock.id);
            setPendingLock(null);
          }}
        />
      )}
    </div>
  );
}

function ChatView({
  contact,
  messages,
  typing,
  onBack,
  onSend,
}: {
  contact: Contact;
  messages: Message[];
  typing: boolean;
  onBack: () => void;
  onSend: (t: string) => void;
}) {
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(() => new Date().toISOString());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date().toISOString()), 30000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, typing]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    onSend(v);
    setText("");
  };

  const status = typing ? "typing…" : contact.alwaysActive ? "Active now" : `${contact.place} · ${fmtTime(now, contact.tz)} local time`;

  return (
    <>
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-neutral-200">
        <button onClick={onBack} className="md:hidden p-2 -ml-2 rounded-full hover:bg-neutral-100 cursor-pointer">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Avatar c={contact} size={44} dot={contact.alwaysActive} />
        <div className="min-w-0">
          <div className="font-bold truncate">
            {contact.name} <span className="text-neutral-400 font-medium text-sm">· {contact.subtitle}</span>
          </div>
          <div className={`text-xs flex items-center gap-1.5 ${typing || contact.alwaysActive ? "text-emerald-600 font-semibold" : "text-neutral-500"}`}>
            {contact.alwaysActive && !typing && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
            {status}
          </div>
        </div>
        <div className="ml-auto hidden sm:flex items-center gap-1.5 text-xs text-neutral-500 bg-neutral-100 rounded-full px-3 py-1.5">
          <Lock className="w-3.5 h-3.5" /> Times in {contact.tzLabel}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-3 sm:px-8 py-5 bg-[#eef1f6]">
        <div className="max-w-3xl mx-auto space-y-1.5">
          {messages.map((m, i) => {
            const prev = messages[i - 1];
            const newDay = !prev || dayKey(prev.ts, contact.tz) !== dayKey(m.ts, contact.tz);
            const mine = m.from === "me";
            return (
              <div key={m.id}>
                {newDay && (
                  <div className="flex justify-center my-4">
                    <span className="text-xs font-semibold text-neutral-500 bg-white/80 shadow-sm rounded-full px-3 py-1">{dayLabel(m.ts, contact.tz)}</span>
                  </div>
                )}
                <div className={`flex ${mine ? "justify-end" : "justify-start"} ${prev && prev.from !== m.from ? "mt-3" : ""}`}>
                  <div
                    className={`max-w-[85%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 shadow-sm ${
                      mine ? "bg-[#0057ff] text-white rounded-br-md" : "bg-white text-neutral-900 rounded-bl-md"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed">
                      {m.link ? <LinkText m={m} mine={mine} /> : m.text}
                    </p>
                    <div className={`text-[11px] mt-1 text-right ${mine ? "text-blue-100" : "text-neutral-400"}`}>{fmtTime(m.ts, contact.tz)}</div>
                  </div>
                </div>
              </div>
            );
          })}
          {typing && (
            <div className="flex justify-start mt-3">
              <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm flex gap-1">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>

      <form onSubmit={submit} className="flex items-center gap-2 px-3 sm:px-6 py-3 bg-white border-t border-neutral-200">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Message ${contact.name}`}
          className="flex-1 rounded-full bg-neutral-100 px-5 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#0057ff]/40"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="w-11 h-11 rounded-full bg-[#0057ff] text-white flex items-center justify-center disabled:opacity-40 hover:bg-blue-600 transition cursor-pointer disabled:cursor-default"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </>
  );
}

function LinkText({ m, mine }: { m: Message; mine: boolean }) {
  const [before, after] = m.text.split(m.link!.label);
  return (
    <>
      {before}
      <a href={m.link!.url} target="_blank" rel="noreferrer" className={`underline font-semibold break-all ${mine ? "text-white" : "text-[#0057ff]"}`}>
        {m.link!.label}
      </a>
      {after}
    </>
  );
}

function PasswordModal({ contact, onCancel, onSuccess }: { contact: Contact; onCancel: () => void; onSuccess: () => void }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === WIE_PASSWORD) onSuccess();
    else {
      setErr(true);
      setPw("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onCancel}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}`}</style>
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
        style={err ? { animation: "shake .4s" } : undefined}
      >
        <div className="flex flex-col items-center text-center">
          <Avatar c={contact} size={72} dot />
          <h3 className="mt-3 text-lg font-bold">{contact.name}</h3>
          <p className="text-sm text-neutral-500 flex items-center gap-1.5 mt-1">
            <Lock className="w-4 h-4" /> This conversation is password protected
          </p>
        </div>
        <input
          autoFocus
          type="password"
          value={pw}
          onChange={(e) => {
            setPw(e.target.value);
            setErr(false);
          }}
          placeholder="Enter password"
          className={`mt-5 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 ${
            err ? "border-red-400 focus:ring-red-300" : "border-neutral-300 focus:ring-[#0057ff]/40"
          }`}
        />
        {err && <p className="mt-2 text-sm text-red-600 font-semibold">Incorrect password. Please try again.</p>}
        <div className="mt-5 flex gap-3">
          <button type="button" onClick={onCancel} className="flex-1 rounded-xl bg-neutral-100 hover:bg-neutral-200 py-3 font-semibold cursor-pointer">
            Cancel
          </button>
          <button type="submit" className="flex-1 rounded-xl bg-[#0057ff] hover:bg-blue-600 text-white py-3 font-semibold cursor-pointer">
            Unlock
          </button>
        </div>
      </form>
    </div>
  );
}
