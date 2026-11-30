import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

const SESSION_KEY = "nj-visit-counted";

// One shared request per page load, so the gate and navbar don't double count.
let pending: Promise<number | null> | null = null;

const loadCount = (): Promise<number | null> => {
  if (pending) return pending;

  let alreadyCounted = false;
  try {
    alreadyCounted = window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    /* storage unavailable: count once per page load */
  }

  pending = fetch("/api/visits", { method: alreadyCounted ? "GET" : "POST" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data: { count?: number } | null) => {
      if (typeof data?.count !== "number") return null;
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      return data.count;
    })
    .catch(() => null);

  return pending;
};

/** Total site visits, counted once per browser session. Hidden if the counter is unreachable. */
const VisitorCount = ({ className = "" }: { className?: string }) => {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    loadCount().then((c) => alive && setCount(c));
    return () => {
      alive = false;
    };
  }, []);

  if (count === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 font-mono text-xs text-primary ${className}`}
      title="Total visits to this portfolio"
    >
      <Eye size={13} />
      {count.toLocaleString("en-IN")} visits
    </span>
  );
};

export default VisitorCount;
