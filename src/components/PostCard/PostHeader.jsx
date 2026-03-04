import { CardHeader, Avatar, Button, Chip, useDisclosure } from "@heroui/react";

import { Globe, MoreHorizontal, Bookmark, Pencil, Trash2 } from "lucide-react";

import { getCurrentTime } from "../../lib/HelperFunctions/helperFunctions";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { profileContext } from "../../Contexts/ProfileContext";
import { deletePost } from "../../services/postServices";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import DeleteConfirmationModal from "../DeleteConfirmationModal/DeleteConfirmationModal";

export default function PostHeader({
  photo,
  _id,
  name,
  username,
  createdAt,
  privacy,
  optionsRef,
  options,
  setOptions,
  body,
  userId,
}) {
  const { profileData } = useContext(profileContext);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isDeleting, setIsDeleting] = useState(false);
  const queryClient = useQueryClient();
  const location = useLocation();
  const navigate = useNavigate();
  const locations = {
    "/": ["posts", "home"],
    "/community": ["posts", "community"],
    "/saved": ["posts", "SavedPosts"],
    "/MyPosts": ["posts", "myPosts"],
  };
  async function handleDeletion() {
    try {
      setIsDeleting(true);
      const data = await deletePost(_id);
      const queryKey = locations[location.pathname];
      if (queryKey) {
        queryClient.invalidateQueries({ queryKey });
      } else {
        queryClient.invalidateQueries({ queryKey: ["posts", "home"] });
        navigate("/community");
      }

      onClose();
      toast.success(data.message);
    } catch (error) {
      console.log(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
      toast.error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    } finally {
      setIsDeleting(false);
    }
  }
  return (
    <>
      <CardHeader className="flex-col items-start px-4 pt-4 pb-0">
        <div className="flex w-full items-center gap-3">
          {/* User Avatar */}
          <Link to={`/post/${_id}`}>
            <Avatar
              src={photo}
              alt={name || "Un Known"}
              size="md"
              className="shrink-0"
            />
          </Link>

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <Link
              to={`/profile/${userId}`}
              className="text-sm font-bold text-foreground hover:underline block truncate"
            >
              {name ?? "Un Known"}
            </Link>
            <div className="flex flex-wrap items-center gap-1 text-xs text-default-500">
              {username && (
                <>
                  <span>{username}</span>
                  <span>·</span>
                </>
              )}
              <Button
                size="sm"
                variant="light"
                className="h-auto min-w-0 px-0.5 py-0.5 text-xs font-semibold"
              >
                {getCurrentTime(createdAt)}
              </Button>
              <span>·</span>
              <Chip
                size="sm"
                variant="light"
                startContent={<Globe size={11} />}
                className="gap-1 px-0 bg-transparent text-xs"
              >
                {privacy}
              </Chip>
            </div>
          </div>

          {/* More Options Button */}
          <div className="relative" ref={optionsRef}>
            <Button
              isIconOnly
              size="sm"
              variant="light"
              radius="full"
              className="text-default-500"
              onPress={() => setOptions((prev) => !prev)}
            >
              <MoreHorizontal size={18} />
            </Button>

            {options && (
              <div className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                <button className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <Bookmark size={15} />
                  Save post
                </button>
                {userId === profileData?._id && (
                  <div className="my-post">
                    <button className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      <Pencil size={15} />
                      Edit post
                    </button>
                    <button
                      onClick={onOpen}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 size={15} />
                      Delete post
                    </button>
                  </div>
                )}
              </div>
            )}

            <DeleteConfirmationModal
              isOpen={isOpen}
              onClose={onClose}
              onConfirm={handleDeletion}
              loading={isDeleting}
              title="Confirm Deletion"
              description="Are you sure you want to remove this post ?This post will be permanently removed from your profile and feed"
            />
          </div>
        </div>

        {/* Post Text */}
        <div className="w-full mt-3 mb-3">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
            {body}
          </p>
        </div>
      </CardHeader>
    </>
  );
}
