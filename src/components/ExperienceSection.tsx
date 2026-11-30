import { motion } from "framer-motion";
import { SectionNum, useProfile, type Profile } from "@/lib/profile";
import { Briefcase, FlaskConical, Code2, ExternalLink } from "lucide-react";

const experiences = [
  {
    id: "fellow",
    icon: FlaskConical,
    title: "Undergraduate Research Fellow - Multi-Agent Systems & LLM Evaluation",
    company: "MGIT, Hyderabad",
    period: "Aug 2026 - Present",
    points: [
      "Perturbation fingerprints: built a fresh 900-item logic benchmark (9 schemas, private held-out split) with 5 perturbation axes (paraphrase, format, order, reversal, knowledge conflict), scoring accuracy, consistency, coverage and cost together",
      "Mitigation x axis matrix: flag-and-reason, format anchoring and self-consistency each fix their home axis but do not transfer to the others; surface noise and belief conflict are separate failure mechanisms",
      "Regret under elicitation: in repeated games where an LLM agent must re-adapt after the opponent switches strategy, score-based and declared-distribution control behave as different controllers (TV gap 0.29-0.37 across 3 models; sign flips in 7/9 settings)",
      "Built resumable, cached experiment pipelines across 15 versions, with multi-seed runs and human audit of results",
    ],
    links: [
      { name: "Research Log", url: "https://github.com/nagajaideep/Research-Work" }
    ],
  },
  {
    id: "anshap",
    icon: Briefcase,
    title: "Full Stack Developer Intern",
    company: "Anshap, Hyderabad",
    period: "Apr 2026 - Jun 2026",
    points: [
      "Built and shipped production features across the data model, backend services, REST APIs and React UI of a web platform serving 3,000+ active users",
      "Integrated LLM APIs into user-facing features and evaluated providers through A/B experiments, improving response quality by 75%",
      "Designed an event-driven backend service for notifications and scheduled re-engagement, increasing daily active-user retention by 40%",
      "Integrated LiveKit APIs into an in-house real-time calling platform, achieving sub-100ms audio latency and cutting third-party infrastructure costs by 60%",
    ],
  },
  {
    id: "osl",
    icon: Code2,
    title: "Software Engineering Intern (Open Source)",
    company: "Open Sciences Lab (Remote, USA)",
    period: "May 2025 - Aug 2025",
    points: [
      "Implemented ASTx-to-Python code generation using object-oriented visitor patterns across 3 node categories, shipped through maintainer-reviewed pull requests",
      "Resolved 27+ critical transpiler bugs and refactored handlers into 10 unified modules, improving transpilation performance by 70%",
      "Automated GitHub Actions CI/CD with 100% unit test coverage across Python 3.9-3.13 and reduced contributor onboarding time by 30%",
    ],
  },
  {
    id: "dataumbrella",
    icon: Code2,
    title: "Open Source Contributor",
    company: "Data Umbrella (Remote)",
    period: "Mar 2026",
    points: [
      "Added Netlify deploy previews, SPA redirects and a prebuild automation step to CI so reviewers can check UI changes visually before merge (merged PR #12)",
      "Fixed failing preview builds by resolving a missing dependency and making the Vite base path environment-aware, keeping GitHub Pages deployments working (merged PR #21)",
    ],
    links: [
      { name: "View Certificate", url: "/certificates/osl certificate.pdf" },
      { name: "Relieving Letter", url: "/certificates/osl reliving letter.png" }
    ],
  },
  {
    id: "viswam",
    icon: Briefcase,
    title: "Tech Lead Intern - AI",
    company: "Viswam.AI",
    period: "May 2025 - Jul 2025",
    points: [
      "Led NLP pipeline development using Transformer models",
      "Contributed 40GB+ dataset and 800+ annotations",
      "Fine-tuned AI models for Indic language applications",
    ],
  },
  {
    id: "iitr",
    icon: FlaskConical,
    title: "Research Intern - Machine Learning",
    company: "IIT Roorkee (CoDA Lab)",
    period: "Apr 2025 - May 2025",
    points: [
      "Achieved 81.68% accuracy in land cover classification using satellite + socio-economic data",
      "Built scalable climate analysis framework using Random Forest, ANOVA, MANOVA",
      "Identified high-risk urban heat zones using ML-driven geospatial analysis",
    ],
    links: [
      { name: "View Certificate", url: "/certificates/iit_roorkee_2025.pdf" },
      { name: "Relieving Letter", url: "/certificates/iit roorkee releving letter.png" }
    ],
  },
];

const ORDER: Record<Profile, string[]> = {
  research: ["fellow", "iitr", "anshap", "osl", "viswam", "dataumbrella"],
  swe: ["anshap", "osl", "dataumbrella", "fellow", "viswam", "iitr"],
};

const ExperienceSection = () => {
  const { profile } = useProfile();
  const ordered = ORDER[profile ?? "research"]
    .map((id) => experiences.find((e) => e.id === id))
    .filter((e): e is (typeof experiences)[number] => Boolean(e));

  return (
  <section id="experience" className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-heading"
      >
        <span className="text-primary font-mono text-xl mr-2"><SectionNum id="experience" /></span>
        Experience
      </motion.h2>
      <div className="section-subheading" />

      <div className="relative border-l-2 border-primary/30 md:ml-[200px] ml-4 space-y-10">
        {ordered.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative pl-8"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[9px] top-8 w-4 h-4 rounded-full bg-primary border-4 border-background" />

            {/* Desktop Period on Left */}
            <div className="hidden md:block absolute -left-[230px] top-[1.8rem] w-[200px] text-right font-mono text-primary text-sm">
              {exp.period}
            </div>

            {/* Experience Card */}
            <div className="glass-card-hover p-6">
              {/* Mobile Period */}
              <p className="md:hidden font-mono text-primary text-xs mb-4">{exp.period}</p>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0 sm:block hidden">
                  <exp.icon size={22} />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-1">{exp.title}</h3>
                  <p className="text-primary text-sm font-mono mb-4">{exp.company}</p>

                  <ul className="space-y-2">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1 shrink-0">-</span>
                        {pt}
                      </li>
                    ))}
                  </ul>

                  {exp.links && exp.links.length > 0 && (
                    <div className="flex flex-wrap gap-3 mt-6">
                      {exp.links.map((linkItem, idx) => (
                        <a
                          key={idx}
                          href={linkItem.url}
                          className="outline-button text-xs py-1.5 px-3 w-fit flex items-center gap-2"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={14} />
                          {linkItem.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
  );
};

export default ExperienceSection;
