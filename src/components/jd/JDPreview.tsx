import React from "react";

interface JDPreviewProps {
  text?: string;
}

const JDPreview: React.FC<JDPreviewProps> = ({ text }) => {
  return <div>{text ?? "No JD extracted yet"}</div>;
};

export default JDPreview;
