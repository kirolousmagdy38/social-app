import { UserPlus } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "@heroui/react";
export default function FriendItem({ friend }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-slate-200 p-2.5">
      {/* Friend info + Follow button */}
      <div className="flex items-center justify-between gap-2">
        <NavLink
          className="flex min-w-0 items-center gap-2 px-1 py-1 text-left hover:bg-gray-100 hover:rounded-full p-4"
          to={"/postdetails"}
        >
          <img
            className="h-10 w-10 rounded-full object-cover"
            src={friend.avatar}
            alt={friend.name}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900 hover:underline">
              {friend.name}
            </p>
            <p className="truncate text-xs text-slate-500">{friend.username}</p>
          </div>
        </NavLink>

        <Button
          size="sm"
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-blue-100 text-blue-600 rounded-full"
        >
          <UserPlus size={13} />
          Follow
        </Button>
      </div>

      <span className="text-[11px] font-semibold w-fit text-slate-500 rounded-full bg-slate-100 px-2 py-0.5">
        {friend.followers} followers
      </span>
    </div>
  );
}
