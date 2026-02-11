import { useMemo, useState } from "react";
import Registration from "./components/Registration";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import { questions as QUESTIONS } from "./data/questions";

export default function App() {
  const questions = useMemo(() => QUESTIONS, []);
  const [step, setStep] = useState("register"); // register | quiz | result
  const [user, setUser] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);

  function startQuiz(userData) {
    setUser(userData);
    setStep("quiz");
  }

  function selectOption(qid, optionIndex) {
    setSelectedAnswers((prev) => ({ ...prev, [qid]: optionIndex }));
  }

  function prev() {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }

  function next() {
    setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
  }

  function submit() {
    setStep("result");
  }

  function restart() {
    setStep("register");
    setUser(null);
    setSelectedAnswers({});
    setCurrentIndex(0);
  }

  if (step === "register") return <Registration onStart={startQuiz} />;

  if (step === "quiz")
    return (
      <Quiz
        user={user}
        questions={questions}
        currentIndex={currentIndex}
        selectedAnswers={selectedAnswers}
        onSelectOption={selectOption}
        onPrev={prev}
        onNext={next}
        onSubmit={submit}
      />
    );

  return (
    <Result
      user={user}
      questions={questions}
      selectedAnswers={selectedAnswers}
      onRestart={restart}
    />
  );
}
