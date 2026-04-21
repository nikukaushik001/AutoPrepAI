import React, { useState } from "react";
import { getQuestions, evaluateAnswer } from "../services/api";
import FeedbackCard from "../components/FeedbackCard";
import "./Interview.css";

const ROLES = [
  { id: "python", label: "🐍 Python" },
  { id: "java",   label: "☕ Java" },
  { id: "webdev", label: "🌐 Web Dev" },
];

const Interview = () => {
  const [role, setRole] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);
  const [sessionScores, setSessionScores] = useState([]);

  const loadQuestions = async (selectedRole) => {
    setError("");
    setLoading(true);
    setFeedback(null);
    setCompleted(false);
    setSessionScores([]);
    try {
      const res = await getQuestions(selectedRole);
      setQuestions(res.data.questions);
      setCurrentIdx(0);
      setAnswer("");
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to load questions.");
    } finally {
      setLoading(false);
    }
  };

  const handleRoleSelect = (r) => {
    setRole(r);
    loadQuestions(r);
  };

  const handleSubmit = async () => {
    if (!answer.trim()) {
      setError("Please type your answer before submitting.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const q = questions[currentIdx];
      const res = await evaluateAnswer(q.question, answer, q.keywords || [], role);
      setFeedback(res.data);
      setSessionScores((prev) => [...prev, res.data.score]);
    } catch (err) {
      setError(err.response?.data?.detail || "Evaluation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setCompleted(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setAnswer("");
      setFeedback(null);
      setError("");
    }
  };

  const avgScore =
    sessionScores.length
      ? Math.round(sessionScores.reduce((a, b) => a + b, 0) / sessionScores.length)
      : 0;

  return (
    <div className="page interview-page">
      <h1>🎤 Mock Interview</h1>
      <p className="subtitle">Select a role to start your practice session.</p>

      <div className="role-selector">
        {ROLES.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => handleRoleSelect(id)}
            className={`role-btn ${role === id ? "active" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading && !questions.length && <p className="loading">Loading questions…</p>}
      {error && <p className="error-msg">⚠ {error}</p>}

      {completed && (
        <div className="session-complete">
          <h2>🎉 Session Complete!</h2>
          <p>
            You answered {sessionScores.length} question{sessionScores.length !== 1 ? "s" : ""}.
          </p>
          <p>
            Average score: <strong>{avgScore}/100</strong>
          </p>
          <button
            className="role-btn active"
            onClick={() => handleRoleSelect(role)}
          >
            Restart
          </button>
        </div>
      )}

      {!completed && questions.length > 0 && (
        <div className="question-area">
          <div className="progress-bar-wrap">
            <div
              className="progress-bar-fill"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            />
          </div>
          <p className="q-counter">
            Question {currentIdx + 1} / {questions.length}
          </p>

          <div className="question-card">
            <p className="q-text">{questions[currentIdx].question}</p>
            <textarea
              rows={5}
              placeholder="Type your answer here…"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={!!feedback || loading}
            />

            {!feedback && (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-submit"
              >
                {loading ? "Evaluating…" : "Submit Answer"}
              </button>
            )}

            {error && <p className="error-msg">⚠ {error}</p>}

            {feedback && (
              <>
                <FeedbackCard feedback={feedback} />
                <button onClick={handleNext} className="btn-next">
                  {currentIdx + 1 >= questions.length ? "Finish Session" : "Next Question →"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Interview;
