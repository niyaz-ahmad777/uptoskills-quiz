export default function Quiz({
  user,
  questions,
  currentIndex,
  selectedAnswers,
  onSelectOption,
  onPrev,
  onNext,
  onSubmit,
}) {
  const q = questions[currentIndex];
  const selected = selectedAnswers[q.id];
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 animate-fadeUp">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">Welcome, {user.name}</h2>
            <p className="text-sm text-white/60">{user.email}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-white/70">
              Question <span className="font-semibold text-white">{currentIndex + 1}</span> /{
              " "}
              {questions.length}
            </p>
            <p className="text-xs text-white/50">Progress: {progress}%</p>
          </div>
        </div>

        <div className="h-2 w-full rounded-full bg-white/10 mb-6">
          <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${progress}%` }} />
        </div>

        <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
          <p className="text-sm text-white/60 mb-2">Q{currentIndex + 1}.</p>
          <h3 className="text-lg font-semibold text-white mb-5">{q.question}</h3>

          <div className="grid gap-3">
            {q.options.map((opt, idx) => {
              const active = selected === idx;
              return (
                <button
                  key={idx}
                  onClick={() => onSelectOption(q.id, idx)}
                  className={[
                    "text-left rounded-xl px-4 py-3 border transition",
                    active
                      ? "bg-indigo-600/20 border-indigo-500 text-white"
                      : "bg-white/5 border-white/10 text-white/90 hover:bg-white/10",
                  ].join(" ")}
                >
                  <span className="font-semibold mr-2">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              onClick={onPrev}
              disabled={currentIndex === 0}
              className="rounded-xl px-4 py-2 border border-white/10 text-white/80 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Prev
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={onNext}
                className="rounded-xl px-5 py-2 bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition"
              >
                Next
              </button>
            ) : (
              <button
                onClick={onSubmit}
                className="rounded-xl px-5 py-2 bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition"
              >
                Submit Quiz
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
