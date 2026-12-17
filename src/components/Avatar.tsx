import type { Contact } from "../data";

export default function Avatar({ c, size = 48, dot }: { c: Contact; size?: number; dot?: boolean }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <img
        src={c.avatar}
        alt={c.name}
        className={`w-full h-full rounded-full ${c.logo ? "object-contain bg-white p-1.5 border border-neutral-200" : "object-cover"}`}
      />
      {dot && (
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
      )}
    </div>
  );
}
