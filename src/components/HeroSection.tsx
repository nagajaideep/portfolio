import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Linkedin, Code } from "lucide-react";
import GitHubActivity from "./GitHubActivity";
import LeetCodeActivity from "./LeetCodeActivity";
import { useProfile, type Profile } from "@/lib/profile";

const content = {
  research: {
    roles: [
      "AI Safety & LLM Evaluation Researcher",
      "Undergraduate Research Fellow",
      "AI/ML Engineer",
      "Open to Research Collaborations",
    ],
    badges: [
      { dot: "bg-primary", text: "Research Fellow: LLM Evaluation & Multi-Agent Systems" },
      { dot: "bg-green-500", text: "Open to Research Collaborations" },
      { dot: "bg-yellow-400", text: "First-Author Paper in IEEE Xplore" },
    ],
    blurb:
      "I build evaluations that test whether LLM behaviour, and the fixes applied to it, actually hold up: reasoning under perturbation, LLM agents that must re-adapt when conditions change, and repairing models after bad training data.",
    cta: { href: "#research", label: "View Publications" },
  },
  swe: {
    roles: [
      "Full-Stack Software Engineer",
      "Backend Engineer (Java / Spring Boot)",
      "AI Engineer: Guarded LLM Agents",
      "Open to SWE Internships",
    ],
    badges: [
      { dot: "bg-primary", text: "Shipped to 3,000+ users at Anshap" },
      { dot: "bg-green-500", text: "Open to SWE / AI Internships, Jan – Jul 2027" },
      { dot: "bg-yellow-400", text: "OpsPilot: LLM agent, live" },
    ],
    blurb:
      "I build full-stack products end to end, from data model and REST APIs to React UI, and put LLM agents into them safely: tool calling with guardrails, human approval, tests and monitoring.",
    cta: { href: "#projects", label: "View Projects" },
  },
} satisfies Record<Profile, unknown>;

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/nagajaideepchowdary/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/nagajaideep", label: "GitHub" },
  { icon: Code, href: "https://leetcode.com/u/jaideepchowdary2/", label: "LeetCode" },
];

const HeroSection = () => {
  const { profile } = useProfile();
  const view = content[profile ?? "research"];
  const roles = view.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 30 : 60;

    if (!deleting && charIndex === current.length) {
      setTimeout(() => setDeleting(true), 2000);
      return;
    }
    if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + (deleting ? -1 : 1));
    }, speed);
    return () => clearTimeout(timer);
  }, [charIndex, deleting, roleIndex, roles]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-6xl mx-auto w-full">
        {/* Latest Achievements Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8"
        >
          {view.badges.map((b) => (
            <div
              key={b.text}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary backdrop-blur-md"
            >
              <span className={`flex h-2 w-2 rounded-full ${b.dot} animate-pulse`}></span>
              {b.text}
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-mono text-primary text-sm mb-5"
        >
          Hi, my name is
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-heading font-black text-5xl md:text-7xl text-foreground mb-3"
        >
          Nagajaideep Chowdary
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-heading font-bold text-3xl md:text-5xl text-muted-foreground mb-6 h-14 md:h-16"
        >
          {roles[roleIndex].substring(0, charIndex)}
          <span className="animate-blink text-primary">|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-muted-foreground max-w-xl text-lg leading-relaxed mb-8"
        >
          {view.blurb}
        </motion.p>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex items-center gap-4 mb-10"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:border-primary/40 transition-all duration-300 relative group"
              aria-label={link.label}
              title={link.label}
            >
              <link.icon size={20} />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-4"
        >
          <a href={view.cta.href} className="teal-button">
            {view.cta.label}
          </a>
          <a href="#contact" className="outline-button">
            Contact Me
          </a>
        </motion.div>

        {/* Activity Maps */}
        {profile === "research" ? (
          <div className="mt-12">
            <GitHubActivity />
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6 mt-12 items-stretch">
            <GitHubActivity />
            <LeetCodeActivity />
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
