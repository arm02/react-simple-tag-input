export const addTag = (tags: string[], inputValue: string): string[] => {
  const newTag = inputValue.trim();
  if (newTag === '') return tags;
  if (tags.includes(newTag)) return tags;
  return [...tags, newTag];
};

export const removeTag = (tags: string[], index: number): string[] => {
  return tags.filter((_, i) => i !== index);
};
