import { Card, CardBody, Button } from "@heroui/react";
import { Users, Search, UserPlus } from "lucide-react";

import FriendItem from "../FriendItem/FriendItem";

const suggestedFriends = [
  {
    name: "Ahmed Bahnasy",
    username: "@bahnasy20222",
    avatar:
      "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1771018057253-2285ec56-8e3c-4ea3-9ee4-c235037ffffe-Screenshot-2026-02-13-at-11.27.15---PM.png",
    followers: 146,
  },
  {
    name: "Ahmed Abd Al-Muti",
    username: "@ahmedmutti",
    avatar:
      "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1771038591307-b70f2a83-d052-400d-a8ea-5c601b51e262-WhatsApp-Image-2026-01-21-at-05.00.10.jpeg",
    followers: 83,
  },
  {
    name: "Ahmed Bahnasy",
    username: "@bahnasy20222w2",
    avatar:
      "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png",
    followers: 67,
  },
  {
    name: "Nourhan",
    username: "@nourhan",
    avatar:
      "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1771068100123-c9bbeba4-0e5f-4246-811e-add6e4890e40-DSC07722.webp",
    followers: 50,
  },
  {
    name: "Ahmed Abd Al-Muti",
    username: "@ahmedmut3ti",
    avatar:
      "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1771071361223-3cf47f81-53bb-47d2-baae-783be7cc51e1-IMG-20251121-WA0041.webp",
    followers: 32,
  },
];

// SuggestedFriends component
export default function SuggestedFriends() {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardBody className="p-4 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-[#1877f2]" />
            <h3 className="text-base font-extrabold text-slate-900">
              Suggested Friends
            </h3>
          </div>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
            {suggestedFriends.length}
          </span>
        </div>

        {/* Search input */}
        <label className="relative block">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            placeholder="Search friends..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-[#1877f2] focus:bg-white"
          />
        </label>

        {/* Friends list */}
        <div className="flex flex-col gap-3">
          {suggestedFriends.map((friend) => (
            <FriendItem key={friend.username} friend={friend} />
          ))}
        </div>

        {/* View more button */}
        <Button className="mt-3 w-full px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-12 font-bold" variant="outline">
          View more
        </Button>
      </CardBody>
    </Card>
  );
}
