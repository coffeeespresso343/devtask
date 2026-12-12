export const calculateFileSize = (size: number): string => {
  const KB = 1024;
  const MB = KB * 1024;

  if (size >= MB) return `${(size / MB).toFixed(1)} MB`;
  return `${(size / KB).toFixed(1)} KB`;
};
