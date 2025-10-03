import React, { useEffect, useMemo, useState } from "react";

/* =========================
   Sai Rushitha — Portfolio
   Light-only, peach background
   ========================= */

const profile = {
  name: "Sai Rushitha Bhimavarapu",
  role: "MSAI • AI/ML Engineer",
  locationLabel: "754 Rock Springs Rd, Coppell, TX",
  email: "sairushithabhimavarapu@gmail.com",
  resumeUrl: "#", // add a PDF link when ready
  social: [
    { label: "GitHub", href: "https://github.com/sairushitha", icon: Github },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/bhimavarapu-sai-rushitha-276637250/",
      icon: Linkedin,
    },
    { label: "Email", href: "mailto:sairushithabhimavarapu@gmail.com", icon: Mail },
  ],
};

const content = {
  highlights: [
    "UNT MSAI · GPA 3.83/4.0",
    "Thesis: multimodal 2D/3D imaging + LLMs with RAG",
    
  ],
  projects: [
    {
      title: "Heart Disease Prediction",
      subtitle: "Decision Tree on clinical dataset",
      description:
        "Preprocessed features and trained decision tree to predict presence of heart disease.",
      tags: ["AI", "Classification"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
    {
      title: "Risk Clause Classifier",
      subtitle: "BERT vs. SVM vs. LR",
      description:
        "Text pipeline with lemmatization, stratified sampling, and error analysis.",
      tags: ["Text", "Sklearn", "BERT"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
    {
      title: "Polyp Segmentation Toolkit",
      subtitle: "UNet / DeepLabV3 on CVC-ClinicDB",
      description:
        "End-to-end training & evaluation with IoU/Dice metrics; clean Colab setup.",
      tags: ["Vision", "Healthcare"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
    {
      title: "Driving School Management",
      subtitle: ".NET + SQL Windows app",
      description:
        "Frontend in .NET, OOP backend, and SQL persistence per client requirements.",
      tags: [".NET", "SQL"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
    {
      title: "Next Word Prediction",
      subtitle: "Language modeling utility",
      description:
        "Auto-complete style predictor using tokenized sequences and n-gram/LSTM variants.",
      tags: ["Text"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
    {
      title: "Breast Cancer Prediction",
      subtitle: "CNN for benign vs malignant",
      description:
        "CNN with tuned hyperparameters and confusion-matrix evaluations.",
      tags: ["Vision", "Healthcare"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
    {
      title: "In-silico Analysis with R",
      subtitle: "FASTA-driven amino acid analysis",
      description:
        "Loaded FASTA sequences and visualized structural properties in R.",
      tags: ["R"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
    {
      title: "Image Classification (CelebA)",
      subtitle: "VGG16 transfer learning",
      description:
        "Transfer learning with VGG16; ~85% test accuracy on attribute classification.",
      tags: ["Vision"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
    {
      title: "Colorectal Cancer Survival Models",
      subtitle: "Logistic vs Polynomial Regression",
      description:
        "Compared models for >60-month survival; logistic performed best.",
      tags: ["Analytics", "Healthcare"],
      links: [{ label: "GitHub", href: "https://github.com/sairushitha" }],
    },
  ],
  publications: [
    {
      title:
        "Docking studies for exploiting the Anti-cancer potential of bioactive compounds",
      venue: "IJAR",
      year: "",
      link: "#",
    },
    {
      title:
        "Refined Evolutionary Trees Through an Exceptionally Compatible Alignment — Substitution Model",
      venue: "Journal of Applied Biology and Biotechnology",
      year: "",
      link: "#",
    },
  ],
};

/* ---------- SKILLS (your stack) ---------- */
const skillIcons = [
  { name: "Python", src: "https://cdn.simpleicons.org/python" },
  { name: "C", src: "https://cdn.simpleicons.org/c" },
  { name: ".NET", src: "https://cdn.simpleicons.org/dotnet" },
  { name: "Git", src: "https://cdn.simpleicons.org/git" },

  { name: "PyTorch", src: "https://cdn.simpleicons.org/pytorch" },
  { name: "TensorFlow", src: "https://cdn.simpleicons.org/tensorflow" },
  { name: "Keras", src: "https://cdn.simpleicons.org/keras" },
  { name: "scikit-learn", src: "https://cdn.simpleicons.org/scikitlearn" },

  { name: "NumPy", src: "https://cdn.simpleicons.org/numpy" },
  { name: "Pandas", src: "https://cdn.simpleicons.org/pandas" },
  { name: "Matplotlib", src: "https://cdn.simpleicons.org/matplotlib" },
  { name: "SQL", src: "https://cdn.simpleicons.org/mysql" },
  { name: "Power BI", src: "https://cdn.simpleicons.org/powerbi" },

  { name: "HuggingFace", src: "https://cdn.simpleicons.org/huggingface" },
  { name: "spaCy", src: "https://cdn.simpleicons.org/spacy" },
  { name: "NLTK", src: "https://cdn.simpleicons.org/nltk" },

  
  

  { name: "Excel", src: "https://cdn.simpleicons.org/microsoftexcel" },
  { name: "PowerPoint", src: "https://cdn.simpleicons.org/microsoftpowerpoint" },
];

/* ---------- Icons (inline SVG) ---------- */
function Github(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.11.8-.25.8-.56v-2c-3.26.71-3.95-1.57-3.95-1.57-.53-1.35-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.26 3.4.96.11-.76.41-1.26.75-1.55-2.6-.3-5.33-1.3-5.33-5.79 0-1.28.46-2.33 1.2-3.15-.12-.3-.52-1.5.11-3.12 0 0 .98-.31 3.2 1.2a11.1 11.1 0 0 1 5.83 0c2.22-1.51 3.2-1.2 3.2-1.2.63 1.62.23 2.82.11 3.12.75.82 1.2 1.87 1.2 3.15 0 4.5-2.74 5.49-5.35 5.79.42.37.8 1.1.8 2.22v3.29c0 .31.22.68.81.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
function Linkedin(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5A2.5 2.5 0 0 1 7.5 6 2.5 2.5 0 0 1 5 8.5 2.5 2.5 0 0 1 2.5 6 2.5 2.5 0 0 1 4.98 3.5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.04 0 4.78 2.66 4.78 6.12V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.78 0-2.05 1.38-2.05 2.8V21h-4V9Z" />
    </svg>
  );
}
function Mail(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M2 5.75C2 4.78 2.78 4 3.75 4h16.5C21.22 4 22 4.78 22 5.75v12.5c0 .97-.78 1.75-1.75 1.75H3.75A1.75 1.75 0 0 1 2 18.25V5.75Zm2.4.75 7.6 5 7.6-5H4.4Zm15.2 1.5-7.1 4.67a1.5 1.5 0 0 1-1.6 0L3.8 8V18h15.8V8Z" />
    </svg>
  );
}
function Pin(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/>
    </svg>
  );
}

/* ---------- Helpers ---------- */
const cx = (...classes) => classes.filter(Boolean).join(" ");
const Section = ({ id, children, className }) => (
  <section id={id} className={cx("max-w-6xl mx-auto px-5 md:px-8 py-20", className)}>
    {children}
  </section>
);

const useScrollSpy = (ids) => {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const handler = () => {
      const offsets = ids.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id, top: Math.abs(rect.top) };
      });
      offsets.sort((a, b) => a.top - b.top);
      setActive(offsets[0]?.id || ids[0]);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [ids]);
  return active;
};

export default function Portfolio() {
  const sections = useMemo(
    () => ["home", "about", "projects", "experience", "skills", "publications", "contact"],
    []
  );
  const active = useScrollSpy(sections);

  const address = "754 Rock Springs Rd, Coppell, TX";
  const googleMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const appleMaps = `https://maps.apple.com/?q=${encodeURIComponent(address)}`;

  return (
    <div className="font-sans antialiased bg-rose-50 text-neutral-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-rose-50/70 border-b border-neutral-200/60">
        <nav className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="text-lg md:text-xl font-semibold tracking-tight">
            {profile.name.split(" ")[0]}<span className="text-neutral-400">.dev</span>
          </a>
          <div className="hidden md:flex items-center gap-6">
            {sections.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={cx(
                  "text-sm hover:opacity-80 transition",
                  active === id && "font-semibold underline underline-offset-8"
                )}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
          {profile.resumeUrl !== "#" && (
            <a
              href={profile.resumeUrl}
              className="px-3 py-1.5 rounded-xl bg-neutral-900 text-white text-xs"
            >
              Resume
            </a>
          )}
        </nav>
      </header>

      {/* HERO */}
      <Section id="home" className="pt-24 pb-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-[0.25em] text-sm text-neutral-500">
              Driven by data, powered by passion.
            </p>

            <h1 className="mt-3 text-4xl md:text-6xl font-black leading-tight">
             Welcome to the collective radiance of <span className="text-rose-600">Rushitha</span>!
            </h1>

            <p className="text-xl md:text-2xl mt-3 text-neutral-700">
              {profile.role}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-2">
                <Pin className="w-4 h-4" />
                {profile.locationLabel}
              </span>
              <a
                href={googleMaps}
                target="_blank"
                rel="noreferrer"
                className="px-2 py-1 rounded-lg bg-white border border-neutral-200 shadow-sm hover:-translate-y-0.5 transition"
              >
                Google Maps
              </a>
              <a
                href={appleMaps}
                target="_blank"
                rel="noreferrer"
                className="px-2 py-1 rounded-lg bg-white border border-neutral-200 shadow-sm hover:-translate-y-0.5 transition"
              >
                Apple Maps
              </a>
            </div>

            <div className="flex gap-3 mt-6 flex-wrap">
              {profile.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-neutral-200 text-sm hover:-translate-y-0.5 transition shadow-sm"
                >
                  {s.icon({ className: "w-4 h-4" })}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-white to-rose-100 shadow-[0_20px_80px_-20px_rgba(0,0,0,0.25)]" />
          </div>
        </div>
      </Section>

      {/* ABOUT (general AI, no UG mention) */}
      <Section id="about">
        <h2 className="text-2xl md:text-3xl font-bold">About</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-700">
          I’m an enthusiastic engineer pursuing my <span className="font-semibold">Master’s in Artificial Intelligence</span> at UNT.
          I enjoy turning ideas into useful, well-built products through careful experimentation and clean engineering.
          I’m looking to contribute in a competitive, learning-focused environment where I can add value from day one.
        </p>

        <ul className="mt-6 grid md:grid-cols-3 gap-3">
          {content.highlights.map((h, i) => (
            <li key={i} className="p-4 border border-neutral-200 rounded-2xl bg-white shadow-sm">{h}</li>
          ))}
        </ul>
      </Section>

      {/* PROJECTS */}
      <Section id="projects">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Projects</h2>
          <a href="#contact" className="text-sm underline underline-offset-4">
            Let’s collaborate →
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {content.projects.map((p, i) => (
            <article
              key={i}
              className="group rounded-3xl border border-neutral-200 p-5 hover:-translate-y-1 transition shadow-sm bg-white"
            >
              <div className="aspect-video rounded-2xl bg-neutral-100 mb-4" />
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-neutral-500">{p.subtitle}</p>
              <p className="text-sm mt-2 text-neutral-700">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 rounded-full border border-neutral-300 bg-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                {p.links.map((l) => (
                  <a key={l.label} href={l.href} className="text-sm underline underline-offset-4">
                    {l.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience">
        <h2 className="text-2xl md:text-3xl font-bold">Experience</h2>
        <div className="mt-8 relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-px before:bg-neutral-200">
          {[
            {
              company: "Hanyaa Auto Technologies Pvt. Ltd.",
              title: "Intern • Junior Software Developer (AI/ML)",
              period: "Nov 2023 – Jan 2024",
              bullets: ["Built AI application components to enhance video/image quality for media workflows."],
            },
            {
              company: "Tessrac Innovations",
              title: "Intern • Java Developer",
              period: "Oct 2023 – Nov 2023",
              bullets: ["Developed Java features and learned production delivery practices."],
            },
            {
              company: "Pfizer — Operational Excellence (OPEX)",
              title: "Intern",
              period: "Jun 2023 – Jul 2023",
              bullets: ["Analyzed inventory and stock processes; trained in Six Sigma Yellow Belt concepts."],
            },
            {
              company: "Dr. Reddy’s Laboratories",
              title: "Intern • Quality Control (Micro)",
              period: "May 2022 – Jun 2022",
              bullets: ["Supported cancer drug research and validation tasks in a QC environment."],
            },
          ].map((e, i) => (
            <div key={i} className="relative pl-10 pb-10">
              <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-white border border-neutral-300 grid place-items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-neutral-900" />
              </div>
              <div className="p-5 rounded-2xl border border-neutral-200 bg-white">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-lg">{e.title}</h3>
                  <span className="text-neutral-500">@ {e.company}</span>
                  <span className="ml-auto text-xs px-2 py-1 rounded-full bg-neutral-100 border border-neutral-200">
                    {e.period}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-neutral-700 list-disc pl-5">
                  {e.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SKILLS — card grid */}
      <Section id="skills">
        <h2 className="text-2xl md:text-3xl font-bold">Skills</h2>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-8">
          {skillIcons.map((s) => (
            <div
              key={s.name}
              className="rounded-2xl bg-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] ring-1 ring-black/5 aspect-square flex flex-col items-center justify-center gap-3 hover:-translate-y-1 transition-transform"
              title={s.name}
            >
              <img
                src={s.src}
                alt={s.name}
                className="h-12 w-12 object-contain"
                onError={(e) => (e.currentTarget.style.opacity = 0.25)}
              />
              <span className="text-sm font-medium text-neutral-700">{s.name}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* PUBLICATIONS */}
      <Section id="publications">
        <h2 className="text-2xl md:text-3xl font-bold">Publications</h2>
        <div className="mt-6 space-y-4">
          {content.publications.map((p, i) => (
            <div key={i} className="p-4 rounded-2xl border border-neutral-200 bg-white">
              <a href={p.link} className="font-medium underline underline-offset-4">
                {p.title}
              </a>
              <div className="text-sm text-neutral-500">
                {p.venue} {p.year && <>· {p.year}</>}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT — rose tinted card, “Let’s connect” */}
      <Section id="contact" className="pb-28">
        <div className="rounded-3xl bg-gradient-to-br from-rose-100 to-rose-50 p-6 md:p-10 border border-rose-200/70 shadow-sm">
          <p className="uppercase tracking-[0.2em] text-sm text-neutral-600">Let’s connect</p>

          <h1 className="mt-2 text-4xl md:text-6xl font-black tracking-tight">
            <span className="text-neutral-900">Sai</span>{" "}
            <span className="text-neutral-900">Rushitha</span>{" "}
            <span className="text-neutral-900">Bhimavarapu</span>
          </h1>

          <p className="mt-3 text-2xl text-neutral-700">MSAI • AI/ML Engineer</p>

          <p className="mt-6 text-xl text-neutral-800">
            I’m eager to connect — feel free to reach out for roles, research, Internships.
          </p>

          <p className="mt-6 text-xl">
            <span className="font-medium">Email:</span>{" "}
            <a
              href={`mailto:${profile.email}`}
              className="underline underline-offset-4 decoration-neutral-500 hover:opacity-80"
            >
              {profile.email}
            </a>
          </p>

          <div className="mt-10 flex gap-6">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/bhimavarapu-sai-rushitha-276637250/"
              target="_blank"
              rel="noreferrer"
              className="h-20 w-28 md:h-24 md:w-32 grid place-items-center rounded-2xl bg-white/90 backdrop-blur border border-neutral-200 shadow-[0_15px_35px_-20px_rgba(0,0,0,0.25)] hover:-translate-y-1 transition"
              aria-label="LinkedIn"
            >
              {Linkedin({ className: "w-8 h-8" })}
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/sairushitha"
              target="_blank"
              rel="noreferrer"
              className="h-20 w-28 md:h-24 md:w-32 grid place-items-center rounded-2xl bg-white/90 backdrop-blur border border-neutral-200 shadow-[0_15px_35px_-20px_rgba(0,0,0,0.25)] hover:-translate-y-1 transition"
              aria-label="GitHub"
            >
              {Github({ className: "w-8 h-8" })}
            </a>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-rose-50">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between text-sm">
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <div className="flex gap-3">
            {profile.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="hover:opacity-80 inline-flex items-center gap-1"
              >
                {s.icon({ className: "w-4 h-4" })}
                <span className="hidden md:inline">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
