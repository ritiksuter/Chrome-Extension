import { useState } from "react";
import { parseResume } from "../../services/resumeParser";

const ResumeUpload = () => {
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    // 🚫 Block PDF in popup
    if (extension === "pdf") {
      setError(
        "PDF upload is not supported in popup. Please upload DOCX."
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      const text = await parseResume(file);
      setResumeText(text);

      chrome.storage.local.set({ resumeText: text });
    } catch (err) {
      setError("Failed to parse resume. Please upload DOCX file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Upload Resume</h3>

      <input
        type="file"
        accept=".docx"
        onChange={handleFileUpload}
      />

      {loading && <p>Parsing resume...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {resumeText && (
        <textarea
          style={{ width: "100%", height: "150px", marginTop: "10px" }}
          value={resumeText}
          readOnly
        />
      )}
    </div>
  );
};

export default ResumeUpload;
