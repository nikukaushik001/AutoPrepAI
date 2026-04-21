import React, { useState } from "react";
import { uploadResume, analyzeResume } from "../services/api";
import "./ResumeUpload.css";

const ResumeUpload = ({ onAnalysis }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadedText, setUploadedText] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError("");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a PDF or TXT file first.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await uploadResume(file);
      setUploadedText(res.data.text);
    } catch (err) {
      setError(err.response?.data?.detail || "Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await analyzeResume(uploadedText);
      onAnalysis(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFallback = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await analyzeResume("");
      onAnalysis(res.data);
    } catch (err) {
      setError("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-upload-card">
      <h2>📄 Upload Your Resume</h2>
      <p className="subtitle">Supported formats: PDF, TXT</p>

      <div className="file-row">
        <input type="file" accept=".pdf,.txt" onChange={handleFileChange} />
        <button onClick={handleUpload} disabled={loading || !file} className="btn btn-primary">
          {loading ? "Uploading…" : "Upload"}
        </button>
      </div>

      {uploadedText && (
        <div className="upload-success">
          <span>✅ Resume loaded ({uploadedText.split(" ").length} words)</span>
          <button onClick={handleAnalyze} disabled={loading} className="btn btn-success">
            {loading ? "Analyzing…" : "Analyze Resume"}
          </button>
        </div>
      )}

      {!uploadedText && (
        <button onClick={handleFallback} disabled={loading} className="btn btn-secondary">
          Use Sample Resume
        </button>
      )}

      {error && <p className="error-msg">⚠ {error}</p>}
    </div>
  );
};

export default ResumeUpload;
