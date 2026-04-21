import React, { useState } from "react";
import ResumeUpload from "../components/ResumeUpload";
import SkillsChart from "../components/SkillsChart";
import "./Home.css";

const Home = () => {
  const [analysis, setAnalysis] = useState(null);

  return (
    <div className="page home-page">
      <section className="hero">
        <h1>🚀 AutoPrep AI</h1>
        <p>Upload your resume, discover your skills, and prepare for your dream interview.</p>
      </section>

      <ResumeUpload onAnalysis={setAnalysis} />

      {analysis && (
        <div className="analysis-result">
          <SkillsChart skills={analysis.skills} score={analysis.score} />
          <div className="word-count-note">
            Resume word count: <strong>{analysis.word_count}</strong>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
