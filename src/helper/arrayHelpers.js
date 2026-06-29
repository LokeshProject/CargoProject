export const nextID = (arr, value,suffix='',defaultId=null) => {
  if (!Array.isArray(arr)) return defaultId;
  const index = arr.findIndex(item => item === value);
  if (index === -1 || index === arr.length - 1) return defaultId;
  return arr[index + 1]+suffix;
};
export const prevID = (arr, value,suffix='',defaultId=null) => {
  if (!Array.isArray(arr)) return defaultId;
  const index = arr.findIndex(item => item === value);
  if (index === -1 || index === 0) return defaultId;
  return arr[index - 1]+suffix;
};

