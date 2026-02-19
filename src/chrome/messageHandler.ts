export const getJobDescription = (): Promise<string> => {
  return new Promise((resolve) => {
    chrome.storage.local.get(["jobDescription"], (result: any) => {
      resolve(result.jobDescription || "");
    });
  });
};
