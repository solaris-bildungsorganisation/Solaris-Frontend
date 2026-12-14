/** Gold circle with a letter, used at the end of the hero avatar pile. */
export function AvatarLetter({ letter = 'W', size = 34 }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#c5a34a] font-bold uppercase text-white ring-2 ring-white"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {letter}
    </span>
  );
}
