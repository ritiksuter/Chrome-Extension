import { useEffect, useState } from "react";
import { getJobDescription } from "../../chrome/messageHandler";
import ResumeUpload from "../../components/resume/ResumeUpload";
import { analyzeJDAndResume } from "../../services/gemini.service";
import type { AnalysisResult } from "../../types/analysis.types";
import MatchScoreChart from "../../components/charts/MatchScoreChart";
import SkillBreakdownChart from "../../components/charts/SkillBreakdownChart";

/* ---------- Helper: Check if current tab is a job portal ---------- */
const isJobPortalUrl = (url: string) => {
  const jobSites = [
    "linkedin.com",
    "indeed.com",
    "naukri.com",
    "glassdoor.com",
    "monster.com",
    "internshala.com",
    "shine.com",
    "cutshort.io",
    "hirist.com",
    "timesjobs.com",
    "wellfound.com",
    "angel.co",
    "foundit.in"
  ];

  return jobSites.some(site => url.includes(site));
};

const Popup = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ---------- Handle JD loading & clearing ---------- */
  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];
      const currentUrl = activeTab?.url || "";

      // ❌ Not on a job portal → clear JD
      if (!isJobPortalUrl(currentUrl)) {
        setJobDescription("");
        setAnalysis(null);
        chrome.storage.local.remove("jobDescription");
        return;
      }

      // ✅ On job portal → fetch latest JD
      getJobDescription().then((jd) => {
        setJobDescription(jd);
      });
    });
  }, []);

  /* ---------- Analyze Resume ---------- */
  const handleAnalyze = async () => {
    setError("");
    setAnalysis(null);
    setLoading(true);

    chrome.storage.local.get(["resumeText"], async (result) => {
      const resumeText = result.resumeText;

      if (!resumeText) {
        setError("Please upload your resume first.");
        setLoading(false);
        return;
      }

      try {
        const aiResult = await analyzeJDAndResume(
          jobDescription,
          resumeText as string
        );
        setAnalysis(aiResult);
      } catch (err) {
        setError("AI analysis failed. Please try again.");
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>JD vs Resume Matcher</h2>

      {/* ---------- Job Description ---------- */}
      {jobDescription ? (
        <textarea
          style={styles.textarea}
          value={jobDescription}
          readOnly
        />
      ) : (
        <p>No Job Description detected.</p>
      )}

      {/* ---------- Resume Upload ---------- */}
      <ResumeUpload />

      {/* ---------- Analyze Button ---------- */}
      <button
        style={styles.button}
        onClick={handleAnalyze}
        disabled={!jobDescription}
      >
        Analyze Resume
      </button>

      {/* ---------- Loading ---------- */}
      {loading && <p>Analyzing resume with AI...</p>}

      {/* ---------- Error ---------- */}
      {error && <p style={styles.error}>{error}</p>}

      {/* ---------- Analysis Result ---------- */}
      {analysis && (
        <div style={styles.resultBox}>
          {/* Match Score */}
          <MatchScoreChart score={analysis.overallScore} />

          {/* Skill Breakdown */}
          <h4 style={styles.subHeading}>Skill Breakdown</h4>
          <SkillBreakdownChart
            matched={analysis.skills.matched.length}
            partial={analysis.skills.partial.length}
            missing={analysis.skills.missing.length}
          />

          {/* Missing Skills */}
          <h4 style={styles.subHeading}>Missing Skills</h4>
          {analysis.skills.missing.length > 0 ? (
            <ul>
              {analysis.skills.missing.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          ) : (
            <p>No missing skills 🎉</p>
          )}

          {/* Suggestions */}
          <h4 style={styles.subHeading}>Suggestions</h4>
          <ul>
            {analysis.suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Popup;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    width: "360px",
    padding: "12px",
    fontFamily: "Arial, sans-serif"
  },
  heading: {
    marginBottom: "10px",
    fontSize: "16px",
    textAlign: "center" as const
  },
  subHeading: {
    marginTop: "12px",
    marginBottom: "6px",
    fontSize: "13px"
  },
  textarea: {
    width: "100%",
    height: "140px",
    fontSize: "12px",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "10px",
    marginTop: "8px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  resultBox: {
    marginTop: "12px",
    padding: "8px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "12px"
  },
  error: {
    color: "red",
    marginTop: "8px"
  }
};
