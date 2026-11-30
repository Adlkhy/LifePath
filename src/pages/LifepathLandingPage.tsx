import { FaArrowRight } from "react-icons/fa";
import { useMemo, useState } from "react";

type Quest = {
  id: number;
  title: string;
  area: "Personal" | "Adventure" | "Learning";
  detail: string;
  icon: string;
  color: string;
};

const initialQuests: Quest[] = [
  {
    id: 1,
    title: "Build a morning routine",
    area: "Personal",
    detail: "Make your first 30 minutes feel intentional.",
    icon: "☀️",
    color: "bg-[#FFF0A8]",
  },
  {
    id: 2,
    title: "Explore somewhere new",
    area: "Adventure",
    detail: "One small trip. A new story to keep.",
    icon: "🧭",
    color: "bg-[#BDEBFF]",
  },
  {
    id: 3,
    title: "Ship a side project",
    area: "Learning",
    detail: "Turn an idea into something real.",
    icon: "🛠️",
    color: "bg-[#D7F1C7]",
  },
];

const areas = [
  { icon: "✨", title: "Personal growth", description: "Build habits and become a little more you." },
  { icon: "🌍", title: "Places & adventures", description: "Keep the places, experiences, and stories you want." },
  { icon: "🤝", title: "People & connection", description: "Make space for the relationships that matter." },
  { icon: "🧠", title: "Skills & learning", description: "Turn curiosity into skills you can actually use." },
];

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path d="M18 2.5c1.5 8.8 6.2 13.5 15.5 15.5C24.2 20 19.5 24.7 18 33.5 16.5 24.7 11.8 20 2.5 18 11.8 16 16.5 11.3 18 2.5Z" fill="currentColor" />
    </svg>
  );
}

export default function LifepathLandingPage() {
  const [activeFilter, setActiveFilter] = useState<"All paths" | Quest["area"]>("All paths");
  const [completed, setCompleted] = useState<number[]>([1]);
  const [dailyDone, setDailyDone] = useState<number[]>([1]);

  const visibleQuests = useMemo(
    () => activeFilter === "All paths" ? initialQuests : initialQuests.filter((quest) => quest.area === activeFilter),
    [activeFilter],
  );

  const progress = Math.round((completed.length / initialQuests.length) * 100);
  const dailyTasks = ["Take a proper break", "Spend 20 minutes learning", "Write down one good thing"];

  function toggleQuest(id: number) {
    setCompleted((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleDailyTask(index: number) {
    setDailyDone((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFFDF6] text-[#18334A]">
      {/* Navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Lifepath home">
          <span className="grid h-10 w-10 place-items-center rounded-[15px] border-2 border-[#18334A] bg-[#FFE16B] text-xl shadow-[3px_3px_0_#18334A]">✳</span>
          <span className="text-2xl leading-0 font-black font-sponge">LifePath<span className="text-[#F29B46]">.</span></span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-[#587084] md:flex">
          <a href="#how-it-works" className="relative inline-block hover:text-[#18334A] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-bottom-right after:scale-x-0 after:bg-[#FFE16B] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100">How it works</a>
          <a href="#your-world" className="relative inline-block hover:text-[#18334A] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-bottom-right after:scale-x-0 after:bg-[#FFE16B] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100">Your world</a>
          <a href="#inside" className="relative inline-block hover:text-[#18334A] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-bottom-right after:scale-x-0 after:bg-[#FFE16B] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:origin-bottom-left hover:after:scale-x-100">Inside LifePath</a>
        </nav>

        <a href="/app" className="group inline-flex items-center gap-2 rounded-full border-2 border-[#18334A] bg-[#FFE16B] px-4 py-2.5 text-sm font-extrabold shadow-[3px_3px_0_#18334A] transition-all hover:-translate-y-0.5 hover:shadow-[4px_5px_0_#18334A] active:translate-y-0 active:shadow-[1px_1px_0_#18334A] sm:px-5">
          Join <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </header>

      {/* Hero */}
      <section id="home" className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-12 sm:gap-14 sm:px-8 md:pt-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:px-12 lg:pb-28">
        <div className="relative z-10 min-w-0 max-w-xl">
          <h1 className="text-[clamp(3rem,7vw,6.2rem)] font-black leading-[0.91] tracking-[-0.075em]">
            Your life is
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">your story.</span>
              <span className="absolute -bottom-1 left-0 right-1 z-0 h-[22%] -rotate-2 rounded-full bg-[#FFE16B] sm:h-[25%]" />
            </span>
            <br />
            Make it <span className="text-[#F29B46]">yours.</span>
          </h1>
          <p className="mt-7  sm:max-w-lg text-base leading-6 text-[#607789] sm:text-lg">
            Lifepath is a cozy space to turn the things you dream about into paths you can actually follow — one little quest, meaningful moment, and new chapter at a time.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="/app" className="group inline-flex items-center justify-center gap-3 rounded-full border-2 border-[#18334A] bg-[#18334A] px-6 py-4 text-sm font-extrabold text-white shadow-[4px_4px_0_#F6B94C] transition-all hover:-translate-y-0.5 hover:shadow-[5px_6px_0_#F6B94C] active:translate-y-0">
              Start your next chapter <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="#how-it-works" className="inline-flex items-center justify-center rounded-full px-5 py-4 text-sm font-bold text-[#587084] transition-colors hover:text-[#18334A]">
              See how it works <span className="ml-2">↓</span>
            </a>
          </div>
          <div className="mt-9 flex items-center gap-3 text-xs font-semibold text-[#8293A0]">
            <div className="flex -space-x-2">
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#FFFDF6] bg-[#FFD8B5]">🌼</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#FFFDF6] bg-[#BDEBFF]">🪁</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#FFFDF6] bg-[#D7F1C7]">⭐</span>
            </div>
            <span>A gentler way to make progress.</span>
          </div>
        </div>

        {/* Interactive product preview */}
        <div className="relative mx-auto w-full min-w-0 max-w-157.5 lg:ml-auto">
          <div className="absolute -right-3 top-7 h-24 w-24 rounded-full bg-[#BDEBFF] opacity-80 blur-[1px] sm:-right-7 sm:h-32 sm:w-32" />
          <div className="absolute -left-7 bottom-6 h-20 w-20 rotate-12 rounded-[26px] bg-[#FFD1B4] sm:-left-10 sm:h-24 sm:w-24" />
          <div className="absolute -right-1 -top-6 z-20 rotate-12 rounded-2xl border-2 border-[#18334A] bg-[#FFE16B] px-4 py-2 text-xs font-black shadow-[3px_3px_0_#18334A] sm:right-0">YOU'VE GOT THIS!</div>

          <div className="relative z-10 min-w-0 rounded-xl border-2 border-[#18334A] bg-white p-4 shadow-[8px_8px_0_#18334A] sm:rounded-[36px] sm:p-6 sm:shadow-[12px_12px_0_#18334A]">
            <div className="flex flex-col items-start gap-3 border-b border-[#EAF0F2] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#91A1AC]">Your little corner</p>
                <h2 className="mt-1 text-lg font-black tracking-tight sm:text-xl">The life I'm building <span>🌱</span></h2>
              </div>
              <button type="button" onClick={() => { setCompleted([]); setDailyDone([]); }} className="shrink-0 rounded-full border border-[#DCE6E9] px-3 py-1.5 text-[11px] font-bold text-[#6D8391] transition hover:border-[#18334A] hover:text-[#18334A]" aria-label="Reset interactive preview">Reset demo ↺</button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-md bg-[#FFF6D5] p-3 sm:p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#A58B40]">Your momentum</p>
                <div className="mt-2 flex items-end gap-1.5"><span className="text-3xl font-black tracking-tight">{progress}%</span><span className="mb-1 text-[10px] font-bold text-[#A58B40]">of demo quests</span></div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/80"><div className="h-full rounded-full bg-[#F3B847] transition-all duration-500" style={{ width: `${progress}%` }} /></div>
              </div>
              <div className="rounded-md bg-[#EAF7F1] p-3 sm:p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#5E9B7C]">Little wins</p>
                <div className="mt-2 flex items-end gap-1.5"><span className="text-3xl font-black tracking-tight">{completed.length}</span><span className="mb-1 text-[10px] font-bold text-[#5E9B7C]">of 3 completed</span></div>
                <p className="mt-3 text-[10px] font-semibold text-[#6D9A83]">Every step counts. ✨</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-black">Your paths</p>
                <p className="mt-0.5 text-[11px] text-[#91A1AC]">Pick a path and explore the demo</p>
              </div>
              <div className="flex max-w-full flex-wrap gap-1 rounded-2xl bg-[#F3F6F6] p-1">
                {(["All paths", "Personal", "Adventure", "Learning"] as const).map((filter) => (
                  <button key={filter} type="button" onClick={() => setActiveFilter(filter)} className={`rounded-full px-2 py-1.5 text-[10px] font-extrabold transition-all sm:px-2.5 ${activeFilter === filter ? "bg-[#18334A] text-white shadow-sm" : "text-[#7F929E] hover:text-[#18334A]"}`}>
                    {filter === "All paths" ? "All" : filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 space-y-2.5">
              {visibleQuests.map((quest) => {
                const isDone = completed.includes(quest.id);
                return (
                  <div key={quest.id} className={`flex items-center gap-3 rounded-2xl border p-3 transition-all ${isDone ? "border-[#B9E2CA] bg-[#F5FBF7]" : "border-[#EAF0F2] bg-white"}`}>
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-xl ${quest.color}`}>{quest.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-xs font-extrabold ${isDone ? "text-[#779987] line-through" : "text-[#29465B]"}`}>{quest.title}</p>
                      <p className="mt-1 truncate text-[10px] text-[#91A1AC]">{quest.detail}</p>
                    </div>
                    <button type="button" onClick={() => toggleQuest(quest.id)} aria-label={isDone ? `Mark ${quest.title} as unfinished` : `Mark ${quest.title} as complete`} className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${isDone ? "border-[#75BD91] bg-[#75BD91] text-white" : "border-[#D7E2E5] text-transparent hover:border-[#75BD91] hover:text-[#75BD91]"}`}>
                      <CheckIcon />
                    </button>
                  </div>
                );
              })}
              {visibleQuests.length === 0 && <p className="rounded-2xl bg-[#F6F8F7] p-4 text-center text-xs text-[#91A1AC]">No quests here just yet.</p>}
            </div>
            <p className="mt-4 text-center text-[10px] font-semibold text-[#9AA9B1]">A tiny preview — your real life map is yours to shape.</p>
          </div>
          <div className="absolute -bottom-7 right-9 z-20 hidden rotate-[-8deg] rounded-full border-2 border-[#18334A] bg-[#FFD1B4] px-4 py-2 text-xs font-black shadow-[3px_3px_0_#18334A] sm:block">Progress, not perfection ♥</div>
        </div>
      </section>

      {/* Positioning strip */}
      <section className="border-y border-[#EEE8D8] bg-[#FFF8E8]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-center sm:px-8 md:flex-row md:text-left lg:px-12">
          <p className="text-sm font-extrabold tracking-tight">Not another productivity scoreboard.</p>
          <p className="max-w-2xl text-sm leading-6 text-[#758895]">A personal map for the things that make life feel full — with enough structure to move forward and enough freedom to change your mind.</p>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#E49A46]">A map, not a rulebook</p>
          <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.055em] sm:text-5xl">Big dreams become <span className="relative inline-block">little quests.<span className="absolute -bottom-1 left-0 right-0 -z-10 h-3 rotate-1 rounded-full bg-[#BDEBFF]" /></span></h2>
          <p className="mt-5 text-base leading-7 text-[#718594]">You don’t need to figure out your whole life today. Just give the next step a place to live.</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <article className="relative rounded-[28px] border-2 border-[#18334A] bg-[#FFF0B8] p-6 shadow-[5px_5px_0_#18334A] sm:p-8">
            <div className="flex items-center justify-between gap-3">
            <span className="text-4xl">🗺️</span>
            <p className=" text-xs font-black uppercase tracking-[0.15em] text-[#A68C42]">01 / Imagine</p>
            </div>
            <h3 className="mt-3 text-2xl font-black tracking-tight">Collect what matters.</h3>
            <p className="mt-3 text-sm leading-7 text-[#786D4B]">Write down the places you want to see, skills you want to learn, people you want close, and experiences you don’t want to miss.</p>
          </article>
          <article className="relative rounded-[28px] border-2 border-[#18334A] bg-[#DDF3FF] p-6 shadow-[5px_5px_0_#18334A] sm:p-8">
            <div className="flex items-center justify-between gap-3">
            <span className="text-4xl">🧩</span>
            <p className=" text-xs font-black uppercase tracking-[0.15em] text-[#5F91AA]">02 / Connect</p>
            </div>
            <h3 className="mt-3 text-2xl font-black tracking-tight">Give dreams a path.</h3>
            <p className="mt-3 text-sm leading-7 text-[#5C7D8E]">Break the big things into chapters and doable quests. Link related goals so each small action has a reason behind it.</p>
          </article>
          <article className="relative rounded-[28px] border-2 border-[#18334A] bg-[#E5F4DF] p-6 shadow-[5px_5px_0_#18334A] sm:p-8">
            <div className="flex items-center justify-between gap-3">
            <span className="text-4xl">🌱</span>
            <p className=" text-xs font-black uppercase tracking-[0.15em] text-[#6A9A6E]">03 / Grow</p>
            </div>
            <h3 className="mt-3 text-2xl font-black tracking-tight">Notice your progress.</h3>
            <p className="mt-3 text-sm leading-7 text-[#66836A]">Celebrate the tiny wins, look back on your memories, and adjust your map as you discover what matters next.</p>
          </article>
        </div>
      </section>

      {/* Life areas */}
      <section id="your-world" className="bg-[#F3F8F5] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20 lg:px-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#6C9C7C]">Your world, your rules</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.055em] sm:text-5xl">A life made of more than a to-do list.</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#718594]">Life is wonderfully messy and has more than one direction. Keep all your different kinds of goals in one place, without forcing them into the same box.</p>
            <a href="/app" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#325A49] transition-all hover:gap-3">Explore your life map <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {areas.map((area, index) => (
              <article key={area.title} className={`rounded-3xl border border-[#DFEAE3] bg-white p-5 transition-transform hover:-translate-y-1 ${index === 0 ? "sm:translate-y-5" : ""} ${index === 3 ? "sm:translate-y-5" : ""}`}>
                <div className="flex items-center justify-start gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F1F7F2] text-2xl">{area.icon}</div>
                <h3 className="text-lg font-black font-comic tracking-tight">{area.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#82939D]">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Feature details */}
      <section id="inside" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#E49A46]">The little things add up</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.055em] sm:text-5xl">Everything has a place.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#718594]">A few thoughtful tools to help you plan ahead, stay present, and remember how far you’ve come.</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <article className="rounded-[28px] border border-[#E8E6DA] bg-[#FFF9E8] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <div><p className="text-xs font-black uppercase tracking-[0.15em] text-[#A58B40]">Make today count</p><h3 className="mt-2 text-2xl font-black tracking-tight">Your daily top 3</h3></div>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl">☀️</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#847A5C]">Choose a few meaningful actions for today. Not 27 priorities. Just the next things that matter.</p>
            <div className="mt-6 space-y-2">
              {dailyTasks.map((task, index) => {
                const isDone = dailyDone.includes(index);
                return (
                  <button key={task} type="button" onClick={() => toggleDailyTask(index)} className={`flex w-full flex-wrap items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-bold transition-all ${isDone ? "border-[#C9E5C8] bg-[#F1F8ED] text-[#7A9B76]" : "border-[#F0E5C7] bg-white/80 text-[#536A75] hover:border-[#D9C98F]"}`}>
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${isDone ? "border-[#7EB77A] bg-[#7EB77A] text-white" : "border-[#C9D5D8] bg-white text-transparent"}`}><CheckIcon /></span>
                    <span className={`min-w-0 flex-1 ${isDone ? "line-through" : ""}`}>{task}</span>
                    {index === 0 && <span className="ml-auto text-[10px] font-black uppercase tracking-wide text-[#C39B43]">A good start</span>}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-[11px] font-semibold text-[#A69A75]">{dailyDone.length} of 3 done · This is a tiny interactive preview</p>
          </article>

          <article className="relative overflow-hidden rounded-[28px] border border-[#DFEAF0] bg-[#E8F6FC] p-6 sm:p-8 lg:col-span-5">
            <div className="absolute -right-7 -top-7 h-28 w-28 rounded-full border-18 border-white/50" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl">📮</span>
            <p className="mt-8 text-xs font-black uppercase tracking-[0.15em] text-[#6396AE]">A note from you, to you</p>
            <h3 className="mt-2 max-w-xs text-2xl font-black tracking-tight">Leave a little message for your future self.</h3>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#6E8998]">Save a thought, a promise, or a reminder of what this season of life feels like. Open it when the time is right.</p>
            <div className="mt-7 -rotate-2 rounded-xl border border-[#D8EAF1] bg-white p-4 shadow-sm">
              <p className="font-serif text-sm italic leading-6 text-[#718594]">“I hope you're still making time for the things that make you feel alive.”</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[#A2B2BA]">A note to future me · Someday</p>
            </div>
          </article>

          <article className="rounded-[28px] border border-[#E7E2F0] bg-[#F3EFFB] p-6 sm:p-8 lg:col-span-5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl">📚</span>
            <p className="mt-7 text-xs font-black uppercase tracking-[0.15em] text-[#8B77B0]">See the bigger picture</p>
            <h3 className="mt-2 text-2xl font-black tracking-tight">Chapters, milestones & skill trees.</h3>
            <p className="mt-3 text-sm leading-6 text-[#817594]">See how your goals connect. Build skills step by step, group quests into chapters, and make the journey feel like yours.</p>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-bold text-[#8B77B0]"><span className="rounded-full bg-white px-3 py-2">Curiosity</span><FaArrowRight className="h-4 w-4" /><span className="rounded-full bg-white px-3 py-2">Practice</span><FaArrowRight className="h-4 w-4" /><span className="rounded-full bg-white px-3 py-2">Growth</span></div>
          </article>

          <article className="rounded-[28px] border border-[#E3EBDD] bg-[#EFF7E9] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div className="max-w-sm">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl">📸</span>
                <p className="mt-7 text-xs font-black uppercase tracking-[0.15em] text-[#70966C]">Look how far you've come</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight">A timeline of a life in motion.</h3>
                <p className="mt-3 text-sm leading-6 text-[#718A6E]">Keep meaningful moments beside your goals. Your progress isn't only what you finish — it’s what you experience along the way.</p>
              </div>
              <div className="grid grid-cols-2 gap-2 self-center sm:w-[48%]">
                <div className="flex aspect-square rotate-[-4deg] items-center justify-center rounded-[18px] border-4 border-white bg-[#FFE1BD] text-4xl shadow-sm">🏕️</div>
                <div className="mt-5 flex aspect-square rotate-[4deg] items-center justify-center rounded-[18px] border-4 border-white bg-[#C8E8F5] text-4xl shadow-sm">🚲</div>
                <div className="-mt-4 flex aspect-square rotate-3 items-center justify-center rounded-[18px] border-4 border-white bg-[#F8D6DC] text-4xl shadow-sm">🎸</div>
                <div className="flex aspect-square -rotate-3 items-center justify-center rounded-[18px] border-4 border-white bg-[#F7E9A9] text-4xl shadow-sm">🌅</div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Closing CTA */}
      <section id="start" className="px-5 pb-16 sm:px-8 lg:px-12 lg:pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl border-2 border-[#18334A] bg-[#FFE16B] px-6 py-14 text-center shadow-[7px_7px_0_#18334A] sm:px-12 sm:py-20">
          <Sparkle className="absolute left-[9%] top-[17%] hidden h-8 w-8 text-white sm:block" />
          <Sparkle className="absolute bottom-[18%] right-[11%] hidden h-10 w-10 rotate-12 text-[#F4A14B] sm:block" />
          <div className="mx-auto max-w-2xl">
            <h2 className="text-4xl font-bold font-sponge sm:text-6xl">The next chapter starts with one small step.</h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#786D4B] sm:text-base">Start collecting your ideas, shape a path that feels right, and make a little more room for the life you want.</p>
            <a href="/app" className="group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-[#18334A] bg-white px-7 py-4 text-sm font-black text-[#18334A] shadow-[4px_4px_0_#18334A] transition-all hover:-translate-y-0.5 hover:shadow-[5px_6px_0_#18334A] active:translate-y-0">
              Make your Lifepath <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 pb-8 text-xs font-semibold text-[#91A1AC] sm:flex-row sm:px-8 lg:px-12">
        <a href="#home" className="text-base font-sponge text-[#18334A]">LifePath<span className="text-[#F29B46]">.</span></a>
        <p className="hidden sm:block">Made for the life you're living — and the one you're growing into.</p>
        <a href="#home" className="transition-colors hover:text-[#18334A]">Back to top ↑</a>
      </footer>
    </main>
  );
}
