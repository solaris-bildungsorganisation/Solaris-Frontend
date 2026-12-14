import { Avatar } from '../../../shared/components/art';

/** Avatar + name + email cell used in the user tables. */
export function Person({ user, size = 32 }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar who={user.avatar} size={size} />
      <div className="flex flex-col gap-[3px] leading-none">
        <strong className="text-[13.5px] font-semibold text-[#4b5563]">{user.name}</strong>
        <span className="text-[11.5px] text-[#6b7280]">{user.email}</span>
      </div>
    </div>
  );
}
