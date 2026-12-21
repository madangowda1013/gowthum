import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { CATEGORIES, LEARNING_FAQS, QUIZZES, SESSIONS } from "@/data/learning";
import { Badge, Button, Card, EmptyState, Ring, fieldClass } from "@/components/ui";
import { ProjectArt } from "@/components/Visuals";

const art = {
  "Solar Energy": "Solar",
  "Wind Energy": "Wind",
  Hydropower: "Hydropower",
  "Biomass Energy": "Biomass",
  "Geothermal Energy": "Solar",
  "Energy Conservation": "Solar",
};

export function LessonBrowser({ base, withProgress = false }) {
  const { lessons, progress, session, quizAttempts } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const filtered = useMemo(
    () =>
      lessons.filter((lesson) => {
        const blob = `${lesson.title} ${lesson.summary} ${lesson.category}`.toLowerCase();
        if (query && !blob.includes(query.trim().toLowerCase())) return false;
        if (category !== "All" && lesson.category !== category) return false;
        if (level !== "All" && lesson.level !== level) return false;
        return true;
      }),
    [category, lessons, level, query]
  );
  const done = progress[session?.id] || {};
  const percent = lessons.length ? Math.round((Object.keys(done).filter((key) => lessons.some((lesson) => lesson.slug === key)).length / lessons.length) * 100) : 0;

  return (
    <div className="space-y-4">
      {withProgress ? (
        <Card className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-sans text-base font-extrabold">Your learning progress</h2>
            <p className="text-sm text-mute">{Object.keys(done).length} items marked complete in this browser.</p>
          </div>
          <Ring value={percent} label="COMPLETE" />
        </Card>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((item) => (
          <button key={item.id} onClick={() => setCategory(item.id)} className={`rounded-card p-4 text-left shadow-card ${category === item.id ? "bg-pine text-white" : "bg-white"}`}>
            <p className="text-xs font-bold uppercase tracking-wide opacity-70">{item.blurb}</p>
            <p className="mt-2 font-extrabold">{item.id}</p>
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <input className={fieldClass} placeholder="Search lessons" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search lessons" />
        <select className={fieldClass} value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Learning level">
          <option>All</option>
          <option>Beginner</option>
          <option>Advanced</option>
        </select>
        <Button variant="secondary" onClick={() => { setCategory("All"); setLevel("All"); setQuery(""); }}>Reset filters</Button>
      </div>
      {filtered.length === 0 ? <EmptyState title="No lessons match" text="Clear a filter or try a simpler word such as solar, bill, or biogas." /> : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((lesson) => (
            <Link key={lesson.slug} to={`${base}/${lesson.slug}`} className="rounded-card bg-white p-4 shadow-card">
              <div className="flex gap-2">
                <Badge>{lesson.level}</Badge>
                {done[lesson.slug] ? <Badge tone="mint">Completed</Badge> : null}
              </div>
              <h2 className="mt-3 font-sans text-lg font-extrabold">{lesson.title}</h2>
              <p className="mt-1 text-xs font-semibold text-forest">{lesson.category} · {lesson.minutes} min read</p>
              <p className="mt-2 text-sm leading-6 text-mute">{lesson.summary}</p>
            </Link>
          ))}
        </div>
      )}
      {withProgress ? <QuizBoard attempts={quizAttempts.filter((item) => item.userId === session?.id)} /> : null}
      <SessionList base={base} />
      <Card>
        <h2 className="font-sans text-base font-extrabold">Common questions</h2>
        <div className="mt-3 space-y-3">
          {LEARNING_FAQS.map((item) => (
            <details key={item.q} className="rounded-2xl bg-canvas px-4 py-3">
              <summary className="cursor-pointer text-sm font-bold">{item.q}</summary>
              <p className="mt-2 text-sm leading-6 text-mute">{item.a}</p>
            </details>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SessionList() {
  return (
    <Card>
      <h2 className="font-sans text-base font-extrabold">Guided sessions</h2>
      <p className="mt-1 text-sm text-mute">No video host is connected. These are structured sessions you can follow and mark complete inside a lesson’s category.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {SESSIONS.map((session) => (
          <div key={session.id} className="rounded-2xl bg-sage p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-forest">{session.category}</p>
            <p className="mt-2 font-extrabold">{session.title}</p>
            <p className="text-xs text-mute">{session.minutes} minutes</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function QuizBoard({ attempts }) {
  return (
    <Card>
      <h2 className="font-sans text-base font-extrabold">Quiz scores</h2>
      {attempts.length === 0 ? <p className="mt-2 text-sm text-mute">You have not submitted a quiz yet. Open a beginner lesson and use the quiz at the bottom.</p> : (
        <ul className="mt-3 divide-y divide-[#F1F5F3]">
          {attempts.map((attempt) => (
            <li key={attempt.id} className="flex items-center justify-between py-2 text-sm">
              <span className="font-semibold">{attempt.title}</span>
              <span>{attempt.score}/{attempt.total}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function LessonDetail({ base, allowQuiz = false }) {
  const { slug } = useParams();
  const { lessons, markProgress, progress, session, addQuizAttempt } = useApp();
  const lesson = lessons.find((item) => item.slug === slug);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  if (!lesson) return <EmptyState title="Lesson not found" text="That page is not in the learning register." />;
  const quiz = QUIZZES.find((item) => item.category === lesson.category && item.level === "Beginner");
  const done = Boolean(progress[session?.id]?.[lesson.slug]);
  const relatedSession = SESSIONS.find((item) => item.category === lesson.category);

  async function complete() {
    await markProgress(lesson.slug);
    setMessage("Marked complete on this browser.");
  }

  async function submitQuiz(event) {
    event.preventDefault();
    if (!quiz) return;
    if (quiz.questions.some((_, index) => answers[index] === undefined)) {
      setResult({ error: "Answer every question before submitting." });
      return;
    }
    const detail = quiz.questions.map((question, index) => ({
      correct: Number(answers[index]) === question.answer,
      explain: question.explain,
      chosen: question.options[answers[index]],
    }));
    const score = detail.filter((item) => item.correct).length;
    setResult({ score, total: quiz.questions.length, detail });
    if (session) {
      await addQuizAttempt({ quizId: quiz.id, title: quiz.title, score, total: quiz.questions.length });
      await markProgress(`quiz-${quiz.id}`);
    }
  }

  return (
    <div className="space-y-4">
      <Link to={base} className="text-sm font-bold text-forest">All lessons</Link>
      <Card>
        <ProjectArt type={art[lesson.category] || "Solar"} />
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge>{lesson.category}</Badge>
          <Badge tone="slate">{lesson.level}</Badge>
          <Badge tone="gold">{lesson.minutes} min</Badge>
        </div>
        <h1 className="mt-3 font-sans text-2xl font-extrabold">{lesson.title}</h1>
        <p className="mt-2 text-sm leading-7 text-mute">{lesson.summary}</p>
      </Card>
      <Section title="Introduction" body={lesson.sections.introduction} />
      <Section title="How it works" body={lesson.sections.how} />
      <ListSection title="Advantages" items={lesson.sections.advantages} />
      <ListSection title="Limitations" items={lesson.sections.limitations} />
      <ListSection title="Applications" items={lesson.sections.applications} />
      <Section title="Environmental benefits" body={lesson.sections.environment} />
      {lesson.references?.length ? (
        <Card>
          <h2 className="font-sans text-base font-extrabold">Official references</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {lesson.references.map((reference) => <li key={reference.url}><a className="inline-flex items-center gap-1 font-bold text-forest underline" href={reference.url} target="_blank" rel="noreferrer">{reference.label} ↗</a></li>)}
          </ul>
        </Card>
      ) : null}
      {relatedSession ? (
        <Card>
          <h2 className="font-sans text-base font-extrabold">Guided session · {relatedSession.title}</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-mute">
            {relatedSession.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
          {allowQuiz && session ? (
            <Button className="mt-4" variant="secondary" onClick={() => markProgress(relatedSession.id)}>Mark session complete</Button>
          ) : null}
        </Card>
      ) : null}
      {allowQuiz && session ? (
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={complete} disabled={done}>{done ? "Already complete" : "Mark lesson complete"}</Button>
          {message ? <p className="text-sm text-forest">{message}</p> : null}
        </div>
      ) : null}
      {allowQuiz && quiz && lesson.level === "Beginner" ? (
        <Card>
          <h2 className="font-sans text-base font-extrabold">{quiz.title}</h2>
          <form className="mt-4 space-y-4" onSubmit={submitQuiz}>
            {quiz.questions.map((question, index) => (
              <fieldset key={question.q}>
                <legend className="text-sm font-bold">{index + 1}. {question.q}</legend>
                <div className="mt-2 space-y-2">
                  {question.options.map((option, optionIndex) => (
                    <label key={option} className="flex items-start gap-2 text-sm leading-6">
                      <input
                        type="radio"
                        name={`q-${index}`}
                        className="mt-1"
                        checked={answers[index] === optionIndex}
                        onChange={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <Button type="submit">Submit quiz</Button>
          </form>
          {result?.error ? <p className="mt-3 text-sm text-red-700">{result.error}</p> : null}
          {result?.detail ? (
            <div className="mt-4 space-y-2">
              <p className="font-extrabold">Score {result.score} / {result.total}</p>
              {result.detail.map((item, index) => (
                <p key={index} className={`rounded-xl px-3 py-2 text-sm ${item.correct ? "bg-mint" : "bg-red-50"}`}>
                  {item.correct ? "Correct. " : `Not quite. `}{item.explain}
                </p>
              ))}
            </div>
          ) : null}
        </Card>
      ) : null}
    </div>
  );
}

function Section({ title, body }) {
  return (
    <Card>
      <h2 className="font-sans text-base font-extrabold">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-ink">{body}</p>
    </Card>
  );
}

function ListSection({ title, items = [] }) {
  return (
    <Card>
      <h2 className="font-sans text-base font-extrabold">{title}</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-mute">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </Card>
  );
}
