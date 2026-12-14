import { BrandGlyph } from '../../../shared/components/icons';

/** Round white badge holding one brand glyph. */
export function Social({ name }) {
  return (
    <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full border border-[#dfe3e8] bg-white">
      <BrandGlyph name={name} size={14} />
    </span>
  );
}
