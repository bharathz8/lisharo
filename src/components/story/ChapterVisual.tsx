import type { StoryChapter } from "@/content/story";

export function ChapterVisual({ motif }: { motif: StoryChapter["visualMotif"] }) {
  return (
    <figure className="chapter-print" aria-hidden="true">
      <div style={{ backgroundImage: "url(/print/" + motif + ".webp)" }} />
    </figure>
  );
}
