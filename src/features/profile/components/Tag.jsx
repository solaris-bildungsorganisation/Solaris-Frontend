/** Small outlined tag used for programs and services. */
export function Tag({ children }) {
  return (
    <em className="rounded-[3px] border border-[#c9ced6] bg-[#fafbfc] px-2 py-[3px] text-[10.5px] not-italic text-[#4b5563]">
      {children}
    </em>
  );
}
