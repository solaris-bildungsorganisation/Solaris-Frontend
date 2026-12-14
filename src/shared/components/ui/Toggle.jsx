export function Toggle({ on = false }) {
  return (
    <span
      role="switch"
      aria-checked={on}
      className={`relative inline-block h-[16px] w-[28px] rounded-full ${on ? 'bg-[#206f6f]' : 'bg-[#d5dae0]'}`}
    >
      <i
        className={`absolute top-[2px] h-[12px] w-[12px] rounded-full bg-white shadow ${on ? 'left-[14px]' : 'left-[2px]'}`}
      />
    </span>
  );
}
