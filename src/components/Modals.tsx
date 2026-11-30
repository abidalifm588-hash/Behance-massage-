import { useEffect, useRef, useState } from 'react';
import type { Contact } from '../data';

export const Logo = ({ dark = false }: { dark?: boolean }) => (
  <div className="flex items-center gap-2 select-none">
    <span className="grid h-8 w-8 place-items-center rounded-md bg-[#0057ff] text-lg font-extrabold leading-none text-white">
      Bē
    </span>
    <span className={`text-xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-[#191919]'}`}>Behance</span>
  </div>
);

export function WarningGate({ onAccept }: { onAccept: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0b0b0f]/95 p-4 backdrop-blur-sm">
      <div className="pop w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#191919] px-6 py-4">
          <Logo dark />
          <span className="rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
            Confidential
          </span>
        </div>
        <div className="border-b-4 border-red-600 bg-red-50 px-6 py-8 text-center sm:px-10">
          <div className="pulse-ring mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-red-600 text-white">
            <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold uppercase tracking-tight text-red-700 sm:text-3xl">⚠ Warning — Strictly Confidential</h1>
          <p className="mx-auto mt-4 max-w-lg text-lg font-semibold leading-snug text-[#191919]">
            Financial transactions take place on this platform, so all conversations must remain strictly confidential.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-neutral-600">
            Do not share, screenshot, forward or discuss anything you read or write here with anyone outside of the conversation.
          </p>
        </div>
        <div className="px-6 py-6 sm:px-10">
          <button
            onClick={onAccept}
            className="w-full rounded-xl bg-[#0057ff] px-6 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-[#0046cc] focus:outline-none focus:ring-4 focus:ring-blue-300 active:scale-[.99] sm:text-lg"
          >
            I understand, and I will keep all conversations secret
          </button>
          <p className="mt-3 text-center text-xs text-neutral-500">By continuing you agree to the confidentiality terms.</p>
        </div>
      </div>
    </div>
  );
}

export function PasswordModal({
  contact,
  onSuccess,
  onCancel,
}: {
  contact: Contact;
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const [value, setValue] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => ref.current?.focus(), []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value === contact.password) onSuccess();
    else {
      setError(true);
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={onCancel}>
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="pop w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center gap-3">
          <img src={contact.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
          <div>
            <p className="font-bold leading-tight">{contact.name}</p>
            <p className="text-xs text-neutral-500">Password-protected conversation</p>
          </div>
        </div>
        <label className="mt-5 block text-sm font-semibold">Enter password</label>
        <div key={shakeKey} className={`mt-2 flex items-center rounded-lg border bg-neutral-50 px-3 ${error ? 'shake border-red-500' : 'border-neutral-300 focus-within:border-[#0057ff]'}`}>
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          <input
            ref={ref}
            type={show ? 'text' : 'password'}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            className="w-full bg-transparent px-2 py-3 text-sm outline-none"
            placeholder="Password"
            autoComplete="off"
          />
          <button type="button" onClick={() => setShow((s) => !s)} className="text-xs font-semibold text-[#0057ff]">
            {show ? 'Hide' : 'Show'}
          </button>
        </div>
        {error && <p className="mt-2 text-sm font-medium text-red-600">Incorrect password. Please try again.</p>}
        <div className="mt-5 flex gap-3">
          <button type="button" onClick={onCancel} className="flex-1 rounded-lg border border-neutral-300 py-2.5 text-sm font-semibold hover:bg-neutral-100">
            Cancel
          </button>
          <button type="submit" className="flex-1 rounded-lg bg-[#0057ff] py-2.5 text-sm font-bold text-white hover:bg-[#0046cc]">
            Unlock chat
          </button>
        </div>
      </form>
    </div>
  );
}
