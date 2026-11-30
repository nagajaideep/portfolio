import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

export type Profile = "research" | "swe";

type ProfileContextValue = {
  profile: Profile | null;
  setProfile: (p: Profile | null) => void;
  /** Section number for this profile's ordering, e.g. "03." */
  num: (sectionId: string) => string;
};

export const SECTION_ORDER: Record<Profile, string[]> = {
  research: ["research", "experience", "education", "skills", "projects", "achievements", "certifications", "contact"],
  swe: ["experience", "projects", "saas", "skills", "opensource", "dsa", "education", "achievements", "certifications", "contact"],
};

export const RESUME: Record<Profile, string> = {
  research: "/resume.pdf",
  swe: "/resume_swe.pdf",
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

// The choice is deliberately not saved: every page load or refresh starts at the profile chooser.
export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfileState] = useState<Profile | null>(null);

  const setProfile = useCallback((p: Profile | null) => {
    setProfileState(p);
    if (window.location.hash || window.location.search) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    window.scrollTo({ top: 0 });
  }, []);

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
