import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Profile = "research" | "swe";

type ProfileContextValue = {
  profile: Profile | null;
  setProfile: (p: Profile | null) => void;
  /** Section number for this profile's ordering, e.g. "03." */
  num: (sectionId: string) => string;
};

const STORAGE_KEY = "nj-profile";

/** Section order for each profile. Ids match the section components below. */
export const SECTION_ORDER: Record<Profile, string[]> = {
  research: ["research", "experience", "education", "skills", "projects", "achievements", "certifications", "contact"],
  swe: ["experience", "projects", "saas", "skills", "opensource", "dsa", "education", "achievements", "certifications", "contact"],
};

export const RESUME: Record<Profile, string> = {
  research: "/resume.pdf",
  swe: "/resume_swe.pdf",
};

const isProfile = (v: unknown): v is Profile => v === "research" || v === "swe";

const readInitial = (): Profile | null => {
  if (typeof window === "undefined") return null;
  const fromUrl = new URLSearchParams(window.location.search).get("profile");
  if (isProfile(fromUrl)) return fromUrl;
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (isProfile(stored)) return stored;
  } catch {
    /* storage unavailable */
  }
  return null;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfileState] = useState<Profile | null>(readInitial);

  const setProfile = useCallback((p: Profile | null) => {
    setProfileState(p);
    try {
      if (p) window.sessionStorage.setItem(STORAGE_KEY, p);
      else window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
    const url = new URL(window.location.href);
    if (p) url.searchParams.set("profile", p);
    else url.searchParams.delete("profile");
    url.hash = "";
    window.history.replaceState(null, "", url.toString());
    window.scrollTo({ top: 0 });
  }, []);

  // Keep the URL shareable: ?profile=research or ?profile=swe opens that view directly.
  useEffect(() => {
    if (!profile) return;
    const url = new URL(window.location.href);
    if (url.searchParams.get("profile") !== profile) {
      url.searchParams.set("profile", profile);
      window.history.replaceState(null, "", url.toString());
    }
  }, [profile]);

  const num = useCallback(
    (sectionId: string) => {
      const order = SECTION_ORDER[profile ?? "swe"];
      const i = order.indexOf(sectionId);
      return i === -1 ? "" : `${String(i + 1).padStart(2, "0")}.`;
    },
    [profile],
  );

  return <ProfileContext.Provider value={{ profile, setProfile, num }}>{children}</ProfileContext.Provider>;
};

export const useProfile = () => {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used inside ProfileProvider");
  return ctx;
};

/** Renders this section's number for the active profile's ordering. */
export const SectionNum = ({ id }: { id: string }) => {
  const { num } = useProfile();
  return <>{num(id)}</>;
};

/** Pick and order items for a profile: only the listed keys are shown, in that order. */
export function curate<T>(items: T[], key: (item: T) => string, keys: string[]): T[] {
  return keys.map((k) => items.find((item) => key(item) === k)).filter((item): item is T => item !== undefined);
}
