import React from "react";

interface Props {
  status?: "idle" | "running" | "done" | "error";
}

const JDExtractorStatus: React.FC<Props> = ({ status = "idle" }) => {
  return <div>JD Extractor: {status}</div>;
};

export default JDExtractorStatus;
