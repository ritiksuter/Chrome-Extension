import React from "react";

interface ResumePreviewProps {
  text?: string;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ text }) => {
  return (
    <pre style={{ whiteSpace: "pre-wrap" }}>{text ?? "No resume loaded"}</pre>
  );
};

export default ResumePreview;
