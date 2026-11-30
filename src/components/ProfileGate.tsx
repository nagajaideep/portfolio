import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Code2 } from "lucide-react";
import { useProfile, type Profile } from "@/lib/profile";
import VisitorCount from "./VisitorCount";

const options: {
  id: Profile;
  icon: typeof FlaskConical;
  kicker: string;
  title: string;
  blurb: string;
  points: string[];
}[] = [
  {
    id: "research",
    icon: FlaskConical,
    kicker: "Research profile",
    title: "AI Research",
    blurb: "LLM evaluation, multi-agent systems and machine unlearning.",
    points: ["First-author paper, IEEE Xplore", "Undergraduate Research Fellow", "Benchmarks, multi-seed experiments"],
  },
  {
    id: "swe",
    icon: Code2,
    kicker: "Engineering profile",
    title: "SWE / AI Engineer",
    blurb: "Full-stack and backend systems with production-grade LLM agents.",
    points: ["Shipped to 3,000+ users at Anshap", "OpsPilot: guarded LLM agent, live", "Java, Spring Boot, React, Python"],
  },
];

const ProfileGate = () => {
  const { setProfile } = useProfile();

  return (
    <section className="relative z-10 min-h-screen flex items-center justify-center px-6 py-16">
      <div className="absolute top-5 right-6">
        <VisitorCount />
      </div>
      <div className="max-w-4xl w-full mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-mono text-primary text-sm mb-4 text-center"
        >
          Hi, I'm Nagajaideep Chowdary
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-heading font-black text-4xl md:text-6xl text-foreground text-center mb-4"
        >
          What brings you <span className="gradient-text">here?</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground text-lg text-center max-w-xl mx-auto mb-12"
        >
          Choose a profile and I'll show you the work that matters most for it. You can switch anytime from the top bar.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {options.map((o, i) => (
            <motion.button
              key={o.id}
              type="button"
              onClick={() => setProfile(o.id)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.12 }}
              className="glass-card-hover group p-8 text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`Open ${o.title} profile`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <o.icon size={24} />
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-primary">{o.kicker}</span>
              </div>

              <h2 className="font-heading font-bold text-2xl text-foreground mb-2">{o.title}</h2>
              <p className="text-muted-foreground text-sm mb-5">{o.blurb}</p>

              <ul className="space-y-2 mb-8">
                {o.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="text-primary shrink-0">▹</span>
                    {pt}
                  </li>
                ))}
              </ul>

              <span className="mt-auto inline-flex items-center gap-2 font-heading font-semibold text-sm text-primary">
                View this profile
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfileGate;
