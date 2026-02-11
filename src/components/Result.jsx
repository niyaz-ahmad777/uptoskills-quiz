export default function Result({ user, questions, selectedAnswers, onRestart }) {
  const details = questions.map((q) => {
    const chosen = selectedAnswers[q.id];
    const correct = q.answerIndex;
    const isCorrect = chosen === correct;
    return { ...q, chosen, correct, isCorrect };
  });

  const right = details.filter((d) => d.isCorrect).length;
  const wrong = details.filter((d) => d.chosen !== undefined && !d.isCorrect).length;
  const skipped = details.filter((d) => d.chosen === undefined).length;

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 animate-fadeUp">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 mb-6">
          <h2 className="text-2xl font-bold text-white">Quiz Result</h2>
          <p className="text-sm text-white/60 mt-1">
            {user.name} • {user.email}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-4 gap-3">
            <Stat title="Total" value={questions.length} />
            <Stat title="Right" value={right} />
            <Stat title="Wrong" value={wrong} />
            <Stat title="Skipped" value={skipped} />
          </div>

          <button
            onClick={onRestart}
            className="mt-5 rounded-xl px-5 py-2 bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition"
          >
            Restart Quiz
          </button>
        </div>

        <div className="space-y-4">
          {details.map((d, i) => (
            <div key={d.id} className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-white/60">Q{i + 1}</p>
                  <h3 className="text-white font-semibold">{d.question}</h3>
                </div>

                <span
                  className={[
                    "text-xs font-semibold px-3 py-1 rounded-full border",
                    d.chosen === undefined
                      ? "border-yellow-500/40 text-yellow-300 bg-yellow-500/10"
                      : d.isCorrect
                      ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10"
                      : "border-rose-500/40 text-rose-300 bg-rose-500/10",
                  ].join(" ")}
                >
                  {d.chosen === undefined ? "SKIPPED" : d.isCorrect ? "RIGHT" : "WRONG"}
                </span>
              </div>

              <div className="mt-4 grid gap-2 text-sm">
                <p className="text-white/80">
                  <span className="text-white/60">Your Answer: </span>
                  {d.chosen === undefined ? (
                    <span className="text-yellow-300">Not Attempted</span>
                  ) : (
                    <span className={d.isCorrect ? "text-emerald-300" : "text-rose-300"}>
                      {d.options[d.chosen]}
                    </span>
                  )}
                </p>

                <p className="text-white/80">
                  <span className="text-white/60">Correct Answer: </span>
                  <span className="text-emerald-300">{d.options[d.correct]}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
      <p className="text-xs text-white/60">{title}</p>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
    </div>
  );
}
