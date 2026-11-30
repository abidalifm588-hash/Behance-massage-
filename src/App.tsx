import { useEffect, useMemo, useRef, useState } from 'react';
import {
  contacts,
  dayKey,
  formatDayLabel,
  formatShortDate,
  formatTime,
  type Contact,
  type Message,
} from './data';
import { generateReply } from './reply';
import { Logo, PasswordModal, WarningGate } from './components/Modals';

type Threads = Record<Contact['id'], Message[]>;

const initialThreads = (): Threads =>
  Object.fromEntries(contacts.map((c) => [c.id, c.messages])) as Threads;

function Avatar({ c, size = 48 }: { c: Contact; size?: number }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <img src={c.avatar} alt={c.name} className="h-full w-full rounded-full object-cover ring-1 ring-black/10" />
      {c.online && (
        <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-green-500 ring-2 ring-white" title="Active now" />
      )}
    </div>
  );
}

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [threads, setThreads] = useState<Threads>(initialThreads);
  const [activeId, setActiveId] = useState<Contact['id'] | null>(null);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [pending, setPending] = useState<Contact | null>(null);
  const [typing, setTyping] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState('');
  const [now, setNow] = useState(Date.now());
  const userTurns = useRef<Record<string, number>>({});
  const endRef = useRef<HTMLDivElement>(null);

  const active = contacts.find((c) => c.id === activeId) ?? null;
  const messages = active ? threads[active.id] : [];

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, activeId, typing]);

  const openChat = (c: Contact) => {
    if (c.password && !unlocked.has(c.id)) setPending(c);
    else setActiveId(c.id);
  };

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    const c = active;
    const mine: Message = { id: crypto.randomUUID(), from: 'me', text, ts: Date.now() };
    setThreads((t) => ({ ...t, [c.id]: [...t[c.id], mine] }));
    setDraft('');

    const turns = (userTurns.current[c.id] = (userTurns.current[c.id] ?? 0) + 1);
    const reply = generateReply(c, text, turns);
    setTimeout(() => setTyping((t) => ({ ...t, [c.id]: true })), 500);
    setTimeout(() => {
      setTyping((t) => ({ ...t, [c.id]: false }));
      setThreads((t) => ({
        ...t,
        [c.id]: [...t[c.id], { id: crypto.randomUUID(), from: 'them', text: reply, ts: Date.now() }],
      }));
    }, 1800 + Math.min(reply.length * 12, 2200));
  };

  const grouped = useMemo(() => {
    if (!active) return [];
    const out: { key: string; label: string; items: Message[] }[] = [];
    for (const m of messages) {
      const key = dayKey(m.ts, active.timeZone);
      const last = out[out.length - 1];
      if (last && last.key === key) last.items.push(m);
      else out.push({ key, label: formatDayLabel(m.ts, active.timeZone), items: [m] });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, active, now]);

  return (
    <div className="flex h-full flex-col bg-white">
      {!accepted && <WarningGate onAccept={() => setAccepted(true)} />}
      {pending && (
        <PasswordModal
          contact={pending}
          onCancel={() => setPending(null)}
          onSuccess={() => {
            setUnlocked((u) => new Set(u).add(pending.id));
            setActiveId(pending.id);
            setPending(null);
          }}
        />
      )}

      {/* Top nav */}
      <header className="flex h-14 shrink-0 items-center justify-between bg-[#191919] px-4">
        <Logo dark />
        <nav className="hidden items-center gap-6 text-sm font-semibold text-neutral-300 md:flex">
          <span className="cursor-default hover:text-white">Explore</span>
          <span className="cursor-default hover:text-white">Assets</span>
          <span className="cursor-default hover:text-white">Jobs</span>
          <span className="border-b-2 border-[#0057ff] py-4 text-white">Messages</span>
        </nav>
        <div className="flex items-center gap-2 rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-400">
          <span className="h-2 w-2 rounded-full bg-green-400" /> Secure session
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className={`${active ? 'hidden md:flex' : 'flex'} w-full shrink-0 flex-col border-r border-neutral-200 bg-white md:w-80 lg:w-96`}>
          <div className="border-b border-neutral-200 px-5 py-4">
            <h2 className="text-xl font-extrabold tracking-tight">Messages</h2>
            <p className="text-xs text-neutral-500">3 client conversations</p>
          </div>
          <ul className="flex-1 overflow-y-auto">
            {contacts.map((c) => {
              const msgs = threads[c.id];
              const last = msgs[msgs.length - 1];
              const locked = !!c.password && !unlocked.has(c.id);
              const isActive = c.id === activeId;
              return (
                <li key={c.id}>
                  <button
                    onClick={() => openChat(c)}
                    className={`flex w-full items-center gap-3 border-b border-neutral-100 px-5 py-4 text-left transition hover:bg-neutral-50 ${isActive ? 'bg-blue-50 shadow-[inset_3px_0_0_#0057ff]' : ''}`}
                  >
                    <Avatar c={c} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate font-bold">{c.name}</span>
                        <span className="shrink-0 text-xs text-neutral-500">{formatShortDate(last.ts, c.timeZone)}</span>
                      </div>
                      <p className="truncate text-xs text-neutral-500">
                        {c.online && <><span className="font-semibold text-green-600">● Always active</span>{' · '}</>}
                        {c.location} · {c.tzLabel}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-neutral-600">
                        {locked ? (
                          <>
                            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                            <span className="italic">Password protected</span>
                          </>
                        ) : (
                          <span className="truncate">{last.from === 'me' ? 'You: ' : ''}{last.text}</span>
                        )}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-neutral-200 px-5 py-3 text-[11px] text-neutral-400">
            Times shown in each contact's local time zone.
          </p>
        </aside>

        {/* Chat pane */}
        <main className={`${active ? 'flex' : 'hidden md:flex'} min-w-0 flex-1 flex-col bg-[#f4f4f4]`}>
          {!active ? (
            <div className="m-auto max-w-xs p-6 text-center text-neutral-500">
              <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-[#0057ff] text-3xl font-extrabold text-white">Bē</div>
              <p className="text-lg font-bold text-[#191919]">Select a conversation</p>
              <p className="mt-1 text-sm">Choose a client from the left to view your messages. Remember: everything here is confidential.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-neutral-200 bg-white px-4 py-3">
                <button onClick={() => setActiveId(null)} className="rounded-full p-2 hover:bg-neutral-100 md:hidden" aria-label="Back">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <Avatar c={active} size={44} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold leading-tight">{active.name}</p>
                  <p className="truncate text-xs text-neutral-500">
                    {typing[active.id] ? (
                      <span className="font-semibold text-[#0057ff]">typing…</span>
                    ) : (
                      <span className={active.online ? 'font-semibold text-green-600' : ''}>{active.status}</span>
                    )}
                    {' · '}{active.location}
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-bold">{formatTime(now, active.timeZone)} <span className="text-xs font-semibold text-neutral-500">{active.tzLabel}</span></p>
                  <p className="text-[11px] text-neutral-500">{active.tzName}</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-6">
                <div className="mx-auto max-w-3xl">
                  {grouped.map((g) => (
                    <div key={g.key}>
                      <div className="my-4 flex justify-center">
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-500 shadow-sm">{g.label}</span>
                      </div>
                      {g.items.map((m) => {
                        const mine = m.from === 'me';
                        return (
                          <div key={m.id} className={`pop mb-2.5 flex items-end gap-2 ${mine ? 'justify-end' : 'justify-start'}`}>
                            {!mine && <img src={active.avatar} alt="" className="h-7 w-7 rounded-full object-cover" />}
                            <div className={`max-w-[85%] sm:max-w-[70%] ${mine ? 'items-end' : 'items-start'} flex flex-col`}>
                              <div className={`whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${mine ? 'rounded-br-md bg-[#0057ff] text-white' : 'rounded-bl-md bg-white text-[#191919] shadow-sm'}`}>
                                {m.text}
                              </div>
                              <span className="mt-1 px-1 text-[11px] text-neutral-500">
                                {formatTime(m.ts, active.timeZone)} {active.tzLabel}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                  {typing[active.id] && (
                    <div className="mb-2 flex items-end gap-2">
                      <img src={active.avatar} alt="" className="h-7 w-7 rounded-full object-cover" />
                      <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm">
                        {[0, 1, 2].map((i) => (
                          <span key={i} className="dot h-2 w-2 rounded-full bg-neutral-400" style={{ animationDelay: `${i * 0.15}s` }} />
                        ))}
                      </div>
                    </div>
                  )}
                  <div ref={endRef} />
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
                className="border-t border-neutral-200 bg-white p-3"
              >
                <div className="mx-auto flex max-w-3xl items-end gap-2">
                  <textarea
                    rows={1}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        send();
                      }
                    }}
                    placeholder={`Message ${active.name.split(' ')[0]}…`}
                    className="max-h-32 min-h-[44px] flex-1 resize-none rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-[15px] outline-none focus:border-[#0057ff] focus:bg-white"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    className="h-11 rounded-xl bg-[#0057ff] px-5 text-sm font-bold text-white transition hover:bg-[#0046cc] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Send
                  </button>
                </div>
              </form>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
