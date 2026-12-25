export const chapters = [
  { id: "uvod", start: 0, end: 0.16 },
  { id: "novy-web", start: 0.16, end: 0.32 },
  { id: "redesign", start: 0.32, end: 0.48 },
  { id: "reseni", start: 0.48, end: 0.64 },
  { id: "postup", start: 0.64, end: 1.01 },
] as const;

export function chapterFromProgress(progress: number) {
  const index = chapters.findIndex(
    (chapter) => progress >= chapter.start && progress < chapter.end,
  );
  return index === -1 ? chapters.length - 1 : index;
}
