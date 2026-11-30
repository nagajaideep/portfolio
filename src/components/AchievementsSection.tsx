import { motion } from "framer-motion";
import { SectionNum, curate, useProfile, type Profile } from "@/lib/profile";
import { Trophy, Award, Medal, Code } from "lucide-react";

const achievements: { id: string; icon: typeof Trophy; text: string }[] = [
  { id: "ieee", icon: Medal, text: "First-author paper published in IEEE Xplore - Biological Age Estimation from Chest Radiographs (ICSCST 2026)" },
  { id: "brainrisk", icon: Medal, text: "Co-author, BrainRiskNet - accepted at ISED 2026 (NIT Warangal)" },
  { id: "amazon", icon: Trophy, text: "Amazon ML Challenge 2026 - Rank 948, 0.981 macro F0.5 on entity resolution over 9-12M record pairs" },
  { id: "isic", icon: Trophy, text: "ISIC MILK10k Benchmark - Team Alpha ranked 55th of 165" },
  { id: "silver", icon: Award, text: "Silver Medal for academic excellence in 2nd year B.Tech with 9.38 CGPA" },
  { id: "acm", icon: Code, text: "Vice Chair, ACM Student Chapter, MGIT" },
  { id: "nasa", icon: Trophy, text: "NASA Space Settlement Contest Winner" },
  { id: "expo", icon: Award, text: "1st Place - State-Level Project Expo" },
  { id: "sih", icon: Medal, text: "Smart India Hackathon Finalist" },
  { id: "gesture", icon: Medal, text: "3rd Place - Gesture AI Hackathon" },
  { id: "dsa", icon: Code, text: "Solved 350+ DSA problems; CodeChef 2★, rank 1,290 of 12,500+ (Starters 238)" },
];

const ORDER: Record<Profile, string[]> = {
  research: ["ieee", "brainrisk", "isic", "amazon", "silver", "nasa", "expo", "acm"],
  swe: ["amazon", "dsa", "expo", "sih", "gesture", "ieee", "silver", "acm", "nasa"],
};

const AchievementsSection = () => {
  const { profile } = useProfile();
  const items = curate(achievements, (a) => a.id, ORDER[profile ?? "research"]);

  return (
  <section id="achievements" className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-heading"
      >
        <span className="text-primary font-mono text-xl mr-2"><SectionNum id="achievements" /></span>
        Achievements
      </motion.h2>
      <div className="section-subheading" />

      <div className="space-y-3">
        {items.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-hover px-5 py-4 flex items-center gap-4"
          >
            <span className="font-mono text-primary text-sm w-8 shrink-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
              <a.icon size={18} />
            </div>
            <p className="text-muted-foreground text-sm sm:text-base">{a.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
  );
};

export default AchievementsSection;
