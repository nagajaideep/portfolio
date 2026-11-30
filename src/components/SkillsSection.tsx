import { motion } from "framer-motion";
import { SectionNum, useProfile, type Profile } from "@/lib/profile";

const skillCategories = [
  {
    title: "AI Safety & Evaluation",
    skills: ["LLM Evaluation Harnesses", "Perturbation & Robustness Testing", "Multi-Agent LLM Simulation", "Machine Unlearning (SCRUB, SSD)", "Multi-Seed Experiment Design", "Statistical Testing (Wilcoxon, MANOVA)", "Guardrails & Prompt-Injection Defences", "Human-in-the-Loop Review"],
  },
  {
    title: "Backend & APIs",
    skills: ["Spring Boot", "Spring Data JPA", "REST APIs", "FastAPI", "Flask", "Node.js", "Flyway", "Event-Driven Services", "Third-Party Integrations"],
  },
  {
    title: "Security & Reliability",
    skills: ["Spring Security", "JWT", "OAuth 2.0", "Role-Based Access Control", "Input Validation", "Resilience4j (Retry, Circuit Breaker)"],
  },
  {
    title: "Testing & Delivery",
    skills: ["JUnit 5", "Mockito", "Testcontainers", "Vitest", "GitHub Actions CI/CD", "Docker", "Prometheus", "Grafana", "Structured Logging"],
  },
  {
    title: "Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "C", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "TypeScript", "Vite", "HTML/CSS", "Accessible UI (WCAG 2.1 AA, axe-core)"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "Redis", "MongoDB", "MySQL", "SQLite"],
  },
  {
    title: "Cloud",
    skills: ["AWS (EC2, S3)", "Azure App Service", "Google Earth Engine", "Docker", "Kubernetes"],
  },
  {
    title: "GenAI & ML",
    skills: ["LLM API Integration", "Tool Calling & Agentic Workflows", "RAG", "Guardrails", "Google Gemini 2.5", "TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face", "LangChain", "LlamaIndex"],
  },
  {
    title: "Libraries",
    skills: ["pandas", "NumPy", "OpenCV", "Matplotlib", "SciPy"],
  },
];

const ORDER: Record<Profile, string[]> = {
  research: ["AI Safety & Evaluation", "GenAI & ML", "Languages", "Libraries", "Backend & APIs", "Databases", "Cloud", "Testing & Delivery", "Security & Reliability", "Frontend"],
  swe: ["Languages", "Backend & APIs", "Frontend", "Databases", "Security & Reliability", "Testing & Delivery", "Cloud", "GenAI & ML", "AI Safety & Evaluation", "Libraries"],
};

const SkillsSection = () => {
  const { profile } = useProfile();
  const ordered = ORDER[profile ?? "research"]
    .map((t) => skillCategories.find((c) => c.title === t))
    .filter((c): c is (typeof skillCategories)[number] => Boolean(c));

  return (
  <section id="skills" className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-heading"
      >
        <span className="text-primary font-mono text-xl mr-2"><SectionNum id="skills" /></span>
        Skills
      </motion.h2>
      <div className="section-subheading" />

      <div className="grid md:grid-cols-2 gap-6">
        {ordered.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <h3 className="font-heading font-semibold text-primary text-sm mb-4 uppercase tracking-wider">
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
  );
};

export default SkillsSection;
