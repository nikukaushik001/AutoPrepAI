import React from "react";
import "./FeedbackCard.css";

const FeedbackCard = ({ feedback }) => {
  if (!feedback) return null;

  const { score, word_count, keywords_matched, strengths, weaknesses, suggestions } = feedback;

  return (
    <div className="feedback-card">
      <div className="feedback-header">
        <span className={`score-badge ${score >= 70 ? "high" : score >= 40 ? "mid" : "low"}`}>
          {score}/100
        </span>
        <span className="word-count">{word_count} words</span>
      </div>

      {keywords_matched?.length > 0 && (
        <div className="tag-row">
          {keywords_matched.map((kw) => (
            <span key={kw} className="kw-tag">{kw}</span>
          ))}
        </div>
      )}

      {strengths?.length > 0 && (
        <div className="feedback-section">
          <h4>✅ Strengths</h4>
          <ul>{strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      )}

      {weaknesses?.length > 0 && (
        <div className="feedback-section">
          <h4>⚠ Weaknesses</h4>
          <ul>{weaknesses.map((w, i) => <li key={i}>{w}</li>)}</ul>
        </div>
      )}

      {suggestions?.length > 0 && (
        <div className="feedback-section">
          <h4>💡 Suggestions</h4>
          <ul>{suggestions.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      )}
    </div>
  );
};

export default FeedbackCard;
