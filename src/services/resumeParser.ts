import mammoth from "mammoth";

export const parseResume = async (file: File): Promise<string> => {
  const fileType = file.name.split(".").pop()?.toLowerCase();

  if (fileType !== "docx") {
    throw new Error("Only DOCX files are supported in popup");
  }

  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
};
