import { useState } from "react";
import logo from "../assets/uptoskills-logo.svg";

export default function Registration({ onStart }) {
  const [form, setForm] = useState({ name: "", email: "" });

  const isValid =
    form.name.trim().length >= 2 &&
    form.email.trim().length >= 6 &&
    form.email.includes("@");

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    onStart(form);
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 flex items-center justify-center">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-3xl" />
      </div>

      <div className="w-full max-w-4xl rounded-3xl bg-white/5 border border-white/10 shadow-2xl overflow-hidden animate-fadeUp">
        <div className="grid md:grid-cols-2">
          {/* LEFT BRAND PANEL */}
          <div className="relative p-7 md:p-10 bg-gradient-to-br from-white/5 to-white/0">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                <img
                  src={logo}
                  alt="Uptoskills"
                  className="h-8 w-8 object-contain animate-floaty"
                />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-tight">
                  Uptoskills
                </p>
                <p className="text-white/60 text-sm">Quiz Platform</p>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-3xl font-bold text-white leading-tight">
                Upgrade your skills <br /> with a quick quiz.
              </h2>
              <p className="mt-3 text-white/60">
                10 MCQ questions • 4 options each • Instant result with right/wrong answers.
              </p>

              {/* Feature Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                <Pill text="React + Tailwind" />
                <Pill text="Fast & Responsive" />
                <Pill text="Result Analytics" />
              </div>
            </div>

            {/* subtle shine bar */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute top-16 left-0 h-10 w-40 bg-white/10 blur-xl -skew-x-12 animate-shine" />
            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="p-7 md:p-10">
            <h1 className="text-2xl font-bold text-white">Uptoskills Quiz</h1>
            <p className="text-sm text-white/60 mt-1">
              Quiz start karne se pehle registration complete karo.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 mt-7">
              <div>
                <label className="text-sm text-white/80">Full Name</label>
                <input
                  className="mt-1 w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none transition
                  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500/40"
                  placeholder="e.g. Niyaz Ahmad"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm text-white/80">Email</label>
                <input
                  className="mt-1 w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none transition
                  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500/40"
                  placeholder="e.g. niyaz@gmail.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={!isValid}
                className="relative w-full overflow-hidden rounded-xl py-3 font-semibold text-white
                bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99]
                disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <span className="relative z-10">Start Quiz</span>
                {/* shine overlay */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine" />
              </button>

              <p className="text-xs text-white/50 text-center">
                Total: 10 Questions • 4 Options each
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function Pill({ text }) {
  return (
    <span className="text-xs text-white/80 border border-white/10 bg-white/5 px-3 py-1 rounded-full">
      {text}
    </span>
  );
}
