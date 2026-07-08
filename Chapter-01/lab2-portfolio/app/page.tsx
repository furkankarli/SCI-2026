import type { ReactNode } from "react";
import { WhoArt, SkillsArt, GoalArt } from "./section-art";

const heroStats = [
  { l: "GPA", v: "3.33/4.00" },
  { l: "LANE F1", v: "0.956" },
  { l: "LANE FPS", v: "600+" },
  { l: "ROLES", v: "3" },
];

const log = [
  {
    tag: "EDU",
    date: "2021–2025",
    text: "Nevşehir Hacı Bektaş Veli Üniv. · Bilgisayar Mühendisliği · 3.33/4.00",
  },
  {
    tag: "EXP",
    date: "2025.07–09",
    text: "AYVOS · Computer Vision Intern · YOLO, BoT-SORT, OpenCLIP ile gerçek zamanlı insan tespiti, poz tahmini ve davranış analizi",
  },
  {
    tag: "EXP",
    date: "2024.06–09",
    text: "Yongatek Microelectronics · Computer Vision Intern · endüstriyel otomasyon için web tabanlı nesne tanıma platformu",
  },
  {
    tag: "EXP",
    date: "2026.03–04",
    text: "Rozgaro.com · Full Stack Developer (freelance) · Flutter / Supabase",
  },
  {
    tag: "LEAD",
    date: "2023–2025",
    text: "Yazılım & İnovasyon Öğrenci Topluluğu · kurucu başkan · 11 konuşmacılı 2 günlük Cappadocia Technology Summit",
  },
];

const domains = [
  "Computer Vision",
  "Real-time Object Detection",
  "Semantic / Instance Segmentation",
  "LLM Agent Workflows",
  "Pose Estimation",
  "Visual Retrieval",
];

const skillGroups = [
  {
    tag: "CV / ML",
    items: [
      { l: "Python", v: 95 },
      { l: "PyTorch", v: 90 },
      { l: "OpenCV", v: 92 },
      { l: "YOLO", v: 90 },
      { l: "OpenCLIP", v: 82 },
      { l: "FAISS", v: 80 },
    ],
  },
  {
    tag: "MLOps",
    items: [
      { l: "FastAPI", v: 85 },
      { l: "Docker", v: 78 },
    ],
  },
  {
    tag: "LLM Agents",
    items: [
      { l: "LangGraph", v: 84 },
      { l: "LangChain", v: 82 },
    ],
  },
];

const projects = [
  {
    id: "P-001",
    name: "Pickwise",
    kind: "LLM Agent",
    desc: "LangGraph tabanlı AI alışveriş asistanı; netleştirici sorular sorup canlı ürün verisiyle kriter bazlı öneri üretir.",
    stack: ["LangGraph", "LangChain", "FastAPI"],
  },
  {
    id: "P-002",
    name: "Fashion Search",
    kind: "Visual Retrieval",
    desc: "OpenCLIP + FAISS tabanlı görsel benzerlik arama sistemi; bir görselden anlık olarak benzer kıyafetleri getirir.",
    stack: ["OpenCLIP", "FAISS", "Python"],
  },
];

const sections = [
  {
    id: "who",
    no: "01",
    title: "Who I Am",
    art: <WhoArt />,
    body: "Ben Furkan Karlı, gerçek zamanlı görüntü işleme ve akıllı agent sistemleri üzerine çalışan bir AI / Machine Learning Engineer'im. Nevşehir Hacı Bektaş Veli Üniversitesi Bilgisayar Mühendisliği'nden 3.33/4.00 GPA ile mezun oldum; AYVOS ve Yongatek'teki computer vision stajlarımla endüstriyel ölçekte projelere katkıda bulundum. Yazılım ve İnovasyon Öğrenci Topluluğu'nu kurup 11 konuşmacılı Cappadocia Technology Summit'i organize ederek topluluğu bir araya getirmeyi de hep önemsedim.",
  },
  {
    id: "skills",
    no: "02",
    title: "My Skills",
    art: <SkillsArt />,
    body: "Computer vision, gerçek zamanlı nesne tespiti ve semantic/instance segmentation alanlarında uzmanlaştım; son dönemde LangGraph ve LangChain ile LLM tabanlı agent workflow'ları tasarlıyorum. Günlük işlerimde Python, PyTorch, OpenCV, YOLO, OpenCLIP ve FAISS'i model geliştirmede, FastAPI ve Docker'ı ise bu modelleri üretime taşımakta kullanıyorum. Pickwise ve Fashion Search gibi projeler, bu araçları uçtan uca bir ürüne dönüştürme pratiği kazandırdı.",
  },
  {
    id: "goal",
    no: "03",
    title: "My Future Goal",
    art: <GoalArt />,
    body: "Üretim ortamında gerçek zamanlı computer vision ve LLM agent sistemleri geliştiren bir AI/ML mühendisi olarak büyümek istiyorum. UFLD/ResNet-18 tabanlı şerit tespiti bitirme projemde 0.956 F1 ve 600+ FPS'ye ulaşıp akademik makalemizi dergiye gönderme deneyimi, araştırmayı endüstriyel uygulamayla birleştirme tutkumu pekiştirdi. Bu yolda hem yayınlanabilir araştırmalar üretmeye hem ürün odaklı AI çözümleri geliştirmeye devam edeceğim.",
  },
];

function Corners() {
  return (
    <>
      <span className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-cyan-400/70" />
      <span className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-cyan-400/70" />
      <span className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-cyan-400/70" />
      <span className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-cyan-400/70" />
    </>
  );
}

function HudCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="relative border border-cyan-500/20 bg-[#0a1224]/60 p-5">
      <Corners />
      <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-cyan-300">
        {title}
      </div>
      {children}
    </div>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
        {label}
      </span>
      <div className="relative h-1.5 flex-1 border border-cyan-500/25 bg-cyan-950/30">
        <div
          className="absolute inset-y-0 left-0 bg-cyan-400/70"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="w-9 shrink-0 text-right font-mono text-[10px] text-cyan-300">
        {value}
      </span>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="font-mono text-3xl text-cyan-300">{value}</div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        {label}
      </div>
    </div>
  );
}

function ProjectCard({
  id,
  name,
  kind,
  desc,
  stack,
}: {
  id: string;
  name: string;
  kind: string;
  desc: string;
  stack: string[];
}) {
  return (
    <div className="relative border border-cyan-500/20 bg-[#0a1224]/60 p-5">
      <Corners />
      <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        {id} · {kind}
      </div>
      <h3 className="text-lg font-semibold text-zinc-50">{name}</h3>
      <p className="mt-2 text-sm leading-7 text-zinc-400">{desc}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {stack.map((s) => (
          <span
            key={s}
            className="border border-cyan-500/25 px-2 py-0.5 font-mono text-[10px] text-cyan-300"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function Section({
  id,
  no,
  title,
  art,
  body,
  children,
}: {
  id: string;
  no: string;
  title: string;
  art: ReactNode;
  body: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-cyan-500/10 py-16 sm:py-20">
      <div className="mb-6 flex items-baseline gap-3">
        <span className="font-mono text-sm text-cyan-400">{no}</span>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          {title}
        </h2>
      </div>
      <div className="relative mb-6 aspect-[11/4] w-full overflow-hidden rounded-xl border border-cyan-500/15">
        {art}
      </div>
      <p className="max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg sm:leading-9">
        {body}
      </p>
      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#060a14] text-zinc-300">
      <div className="hud-grid pointer-events-none fixed inset-0 opacity-50" />

      <nav className="sticky top-0 z-50 border-b border-cyan-500/10 bg-[#060a14]/85 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3 sm:px-10">
          <a
            href="#top"
            className="font-mono text-xs tracking-widest text-cyan-300"
          >
            F.KARLI // AI-ML
          </a>
          <div className="hidden gap-6 font-mono text-[11px] uppercase tracking-widest text-zinc-400 sm:flex">
            <a href="#who" className="transition-colors hover:text-cyan-300">
              01 who
            </a>
            <a href="#skills" className="transition-colors hover:text-cyan-300">
              02 skills
            </a>
            <a href="#goal" className="transition-colors hover:text-cyan-300">
              03 goal
            </a>
          </div>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            open to work
          </span>
        </div>
      </nav>

      <main className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10">
        <header id="top" className="flex flex-col gap-6 py-20 sm:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
            AI / Machine Learning Engineer
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-zinc-50 sm:text-7xl">
            Furkan Karlı
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-400">
            Gerçek zamanlı computer vision ve LLM agent sistemleri üzerine
            çalışan; araştırmayı ürünle buluşturan bir mühendis.
          </p>
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-cyan-500/15 bg-cyan-500/10 sm:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.l} className="bg-[#060a14] p-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {s.l}
                </div>
                <div className="mt-1 font-mono text-lg text-cyan-300">{s.v}</div>
              </div>
            ))}
          </div>
        </header>

        <Section
          id={sections[0].id}
          no={sections[0].no}
          title={sections[0].title}
          art={sections[0].art}
          body={sections[0].body}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <HudCard title="Profile // Edu & Experience">
              <ul className="flex flex-col gap-3">
                {log.map((e) => (
                  <li
                    key={`${e.tag}-${e.date}`}
                    className="flex gap-3 border-l border-cyan-500/20 pl-3"
                  >
                    <span className="w-12 shrink-0 font-mono text-[10px] uppercase text-cyan-300">
                      {e.tag}
                    </span>
                    <span className="w-24 shrink-0 font-mono text-[10px] text-zinc-500">
                      {e.date}
                    </span>
                    <span className="text-sm leading-6 text-zinc-400">
                      {e.text}
                    </span>
                  </li>
                ))}
              </ul>
            </HudCard>
            <HudCard title="Focus // Domains">
              <ul className="flex flex-wrap gap-2">
                {domains.map((d) => (
                  <li
                    key={d}
                    className="border border-cyan-500/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300"
                  >
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-cyan-500/15 pt-3 font-mono text-[10px] text-zinc-600">
                cv · detection · segmentation · llm agents
              </div>
            </HudCard>
          </div>
        </Section>

        <Section
          id={sections[1].id}
          no={sections[1].no}
          title={sections[1].title}
          art={sections[1].art}
          body={sections[1].body}
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <HudCard title="Skill Matrix // Confidence">
              {skillGroups.map((g) => (
                <div key={g.tag} className="mb-5 last:mb-0">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    {g.tag}
                  </div>
                  <div className="flex flex-col gap-2">
                    {g.items.map((it) => (
                      <Bar key={it.l} label={it.l} value={it.v} />
                    ))}
                  </div>
                </div>
              ))}
            </HudCard>
            <div className="flex flex-col gap-4">
              {projects.map((p) => (
                <ProjectCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  kind={p.kind}
                  desc={p.desc}
                  stack={p.stack}
                />
              ))}
            </div>
          </div>
        </Section>

        <Section
          id={sections[2].id}
          no={sections[2].no}
          title={sections[2].title}
          art={sections[2].art}
          body={sections[2].body}
        >
          <div className="relative border border-cyan-500/25 bg-gradient-to-b from-[#0c1a33] to-[#0a1224] p-6">
            <Corners />
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                  Featured · Graduation Thesis
                </div>
                <h3 className="mt-1 text-2xl font-semibold text-zinc-50">
                  Semantic Lane Detection
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Otonom sürüş için gerçek zamanlı şerit tespiti.
                </p>
              </div>
              <div className="flex gap-8">
                <Metric label="F1" value="0.956" />
                <Metric label="FPS" value="600+" />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-cyan-500/15 pt-4 font-mono text-[11px]">
              <span className="uppercase text-zinc-500">model</span>
              <span className="text-cyan-300">UFLD · ResNet-18</span>
              <span className="uppercase text-zinc-500">· status</span>
              <span className="text-cyan-300">paper submitted</span>
            </div>
          </div>
        </Section>
      </main>

      <footer className="relative z-10 border-t border-cyan-500/10 px-6 py-10 sm:px-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            <div className="text-cyan-300">Furkan Karlı</div>
            <div>AI / ML Engineer · Nevşehir, TR</div>
          </div>
          <div className="flex gap-3 font-mono text-[10px] uppercase tracking-widest">
            <a
              href="#"
              className="border border-cyan-500/20 px-3 py-1.5 text-zinc-400 transition-colors hover:text-cyan-300"
            >
              GitHub
            </a>
            <a
              href="#"
              className="border border-cyan-500/20 px-3 py-1.5 text-zinc-400 transition-colors hover:text-cyan-300"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="border border-cyan-500/20 px-3 py-1.5 text-zinc-400 transition-colors hover:text-cyan-300"
            >
              Mail
            </a>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-4xl font-mono text-[10px] text-zinc-600">
          {"// built with Next.js · Tailwind · single-page HUD portfolio"}
        </div>
      </footer>
    </div>
  );
}
