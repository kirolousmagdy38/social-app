import { CardBody, Button, Divider } from "@heroui/react";

import { Repeat2, ThumbsUp } from "lucide-react";

import { Link } from "react-router-dom";

export default function PostBody({
  image,
  _id,
  commentsCount,
  sharesCount,
  likesCount,
  onOpen,
}) {
  return (
    <>
      <CardBody className="p-0 overflow-hidden">
        {/* Post Image - Clickable */}
        {image && (
          <div className="max-h-155 overflow-hidden">
            <button
              type="button"
              onClick={onOpen}
              className="group relative block w-full cursor-zoom-in"
            >
              <img
                alt="post"
                src={image}
                className="w-full object-cover cursor-pointer"
              />
              <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10"></span>
            </button>
          </div>
        )}
        {/* Post Stats */}
        <div className="px-4 pb-2 pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-default-500">
            {/* Likes */}
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1877f2]">
                <ThumbsUp size={12} className="text-white" fill="white" />
              </span>
              <button className="font-semibold transition cursor-default hover:underline">
                {likesCount} likes
              </button>
            </div>

            {/* Shares and Comments */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
              <span className="inline-flex items-center gap-1">
                <Repeat2 size={13} />
                {sharesCount} shares
              </span>
              <span>{commentsCount} comments</span>
              <Button
                size="sm"
                variant="light"
                className="h-auto px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
              >
                <Link to={`/post/${_id}`}> View details</Link>
              </Button>
            </div>
          </div>
        </div>

        <Divider className="mx-4" />
      </CardBody>
    </>
  );
}
