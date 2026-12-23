interface PlaceStoryProps {
  text: string;
}

/** Por qué elegiste este rincón de Sevilla para esta parada */
export function PlaceStory({ text }: PlaceStoryProps) {
  return (
    <aside className="vichy-sage rounded-2xl border border-[#A9B59B]/55 px-4 py-3.5 text-sm leading-relaxed text-[#795F53]">
      <p className="mb-1 font-serif-vintage text-xs font-semibold tracking-wide text-[#7F8E6F] uppercase">
        Por qué este lugar
      </p>
      <p>{text}</p>
    </aside>
  );
}