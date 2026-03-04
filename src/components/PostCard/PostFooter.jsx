import {
  CardFooter,
  Button,
  Divider,
  Spinner,
  Chip,
  Card,
  Select,
  SelectItem,
  Avatar,
  Textarea,
} from "@heroui/react";

import {
  ThumbsUp,
  MessageCircle,
  Share2,
  ImageIcon,
  Smile,
  Send,
  X,
} from "lucide-react";
import {
  createComment,
  getPostComments,
} from "../../services/commentsServices";
import { useContext, useEffect, useState } from "react";
import { getCurrentTime } from "../../lib/HelperFunctions/helperFunctions";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaHourglassEnd } from "react-icons/fa";
import { profileContext } from "../../Contexts/ProfileContext";
export default function PostFooter({
  topComment,
  commentCreatorname,
  topCommentcontent,
  commentCreatorphoto,
  postId,
  postDetails,
}) {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCommentsOpened, setIsCommentsOpened] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [selectedSort, setSelectedSort] = useState("relevant");
  const [image, setImage] = useState(null);
  const [isLoadingCreateComment, setIsLoadingCreateComment] = useState(false);
  const { profileData } = useContext(profileContext);
  const [showMoreComments, setShowMoreComments] = useState(4);
  const [previewImage, setPreviewImage] = useState(null);
  // const handleCommentSubmit = () => {
  //   if (commentText.trim()) {
  //     console.log("Submitting comment:", commentText);
  //     setCommentText("");
  //   }
  // };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // console.log("Image uploaded:", file);
      setPreviewImage(URL.createObjectURL(file));
      setImage(file);
    }
  };

  async function fetchPostComments(postId) {
    try {
      setIsLoading(true);
      const { data } = await getPostComments(postId);
      setComments(data.comments);
      // console.log(comments);
    } catch (error) {
      console.log(error?.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAddComment() {
    try {
      setIsLoadingCreateComment(true);
      // handleCommentSubmit();
      // handleImageUpload();
      const formData = new FormData();
      if (commentText) {
        formData.append("content", commentText);
      }
      if (image) {
        formData.append("image", image);
      }
      const data = await createComment(postId, formData);
      toast.success(data.message);
      fetchPostComments(postId);
      setCommentText("");
      setImage(null);
      setPreviewImage(null);
    } catch (error) {
      console.log(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    } finally {
      setIsLoadingCreateComment(false);
    }
  }
  useEffect(() => {
    return () => {
      if (previewImage) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);
  return (
    <>
      {" "}
      <CardFooter className="p-1">
        {/* Post Actions */}
        <div className="grid grid-cols-3 gap-1 w-full">
          <Button
            variant="light"
            className="flex items-center justify-center gap-1.5 text-xs font-semibold sm:gap-2 sm:text-sm text-default-600"
            startContent={<ThumbsUp size={18} />}
          >
            Like
          </Button>

          <Button
            onPress={() => {
              if (!isCommentsOpened) {
                fetchPostComments(postId);
              }
              setIsCommentsOpened((prev) => !prev);
            }}
            variant="light"
            className="flex items-center justify-center gap-1.5 text-xs font-semibold sm:gap-2 sm:text-sm text-default-600"
            startContent={
              !isLoading ? <MessageCircle size={18} /> : <Spinner />
            }
          >
            Comment
          </Button>

          <Button
            variant="light"
            className="flex items-center justify-center gap-1.5 text-xs font-semibold sm:gap-2 sm:text-sm text-default-600"
            startContent={<Share2 size={18} />}
          >
            Share
          </Button>
        </div>
      </CardFooter>
      <Divider className="mx-4 mb-2" />
      {/* Top Comment  */}
      {!isCommentsOpened ? (
        topComment && (
          <div className="mx-4 mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Top Comment
            </p>
            {/* Comment Content */}
            <div className="flex items-start gap-2">
              {/* User Avatar */}
              <img
                alt={commentCreatorname}
                className="h-8 w-8 rounded-full object-cover"
                src={commentCreatorphoto}
              />
              {/* Comment Body */}
              <div className="min-w-0 flex-1 rounded-2xl bg-white px-3 py-2">
                <p className="truncate text-xs font-bold text-slate-900">
                  {commentCreatorname}
                </p>
                <p className="mt-0.5 whitespace-pre-wrap text-sm text-slate-700">
                  {topCommentcontent}
                </p>
              </div>
            </div>
            {/* View All Comments Button */}
            {!postDetails && (
              <div className="flex gap-4">
                {showMoreComments < comments.length && (
                  <button
                    className="mt-2 text-xs font-bold text-[#1877f2] hover:underline"
                    onClick={() => setShowMoreComments(showMoreComments + 4)}
                  >
                    Show more comments
                  </button>
                )}
                <button className="mt-2 text-xs font-bold text-[#1877f2] hover:underline">
                  <Link to={`/post/${postId}`}> View all comments</Link>
                </button>
              </div>
            )}
          </div>
        )
      ) : (
        <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
          {/* Header: Comments count and sort */}
          <Card className="mb-3 shadow-none">
            <div className="flex flex-wrap  items-center justify-between gap-2 px-3 py-2">
              <div className="flex items-center gap-2">
                <p className="text-sm font-extrabold tracking-wide text-slate-700">
                  Comments
                </p>
                <Chip
                  size="sm"
                  className="bg-[#e7f3ff] text-[#1877f2]"
                  classNames={{
                    content: "text-[11px] font-bold px-1",
                  }}
                >
                  {comments.length}
                </Chip>
              </div>

              <Select
                size="sm"
                className="w-50"
                selectedKeys={[selectedSort]}
                onChange={(e) => setSelectedSort(e.target.value)}
                classNames={{
                  trigger: "h-8 min-h-8 bg-slate-50 border-slate-200",
                  value: "text-xs font-bold text-slate-700",
                }}
                aria-label="Sort comments"
              >
                <SelectItem key="relevant" value="relevant">
                  Most relevant
                </SelectItem>
                <SelectItem key="newest" value="newest">
                  Newest
                </SelectItem>
              </Select>
            </div>
          </Card>

          {/* Comments List */}
          <div className="space-y-2">
            {comments.slice(0, showMoreComments).map((comment) => (
              <div
                key={comment._id}
                className="relative flex items-start gap-2"
              >
                <Avatar
                  src={comment?.commentCreator?.photo}
                  alt={comment?.commentCreator?.name}
                  size="sm"
                  className="mt-0.5 shrink-0"
                />

                <div className="min-w-0 flex-1">
                  <div className="relative inline-block max-w-full rounded-2xl bg-[#f0f2f5] px-3 py-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold text-slate-900">
                          {comment?.commentCreator?.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {getCurrentTime(comment?.createdAt)}
                        </p>
                        <div className="options"></div>
                      </div>
                    </div>

                    {comment.image && (
                      <img
                        alt="Comment"
                        className="mt-2 max-h-52 w-full rounded-lg object-cover"
                        src={comment?.image}
                      />
                    )}

                    <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
                      {comment?.content}
                    </p>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between px-1">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-semibold text-slate-400">
                        {getCurrentTime(comment?.createdAt)}
                      </span>
                      <Button
                        size="sm"
                        variant="light"
                        className="h-auto min-w-0 px-0 text-xs font-semibold text-slate-500"
                      >
                        Like ({comment.likes.length})
                      </Button>
                      <Button
                        size="sm"
                        variant="light"
                        className="h-auto min-w-0 px-0 text-xs font-semibold text-slate-500 hover:text-[#1877f2]"
                      >
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {image && (
            <div className="relative mt-3">
              <img
                src={previewImage}
                alt="Upload preview"
                className="max-h-60 w-full rounded-lg object-cover"
              />
              <Button
                isIconOnly
                size="sm"
                color="danger"
                variant="solid"
                className="absolute right-2 top-2 rounded-full flex justify-center items-center"
                onPress={() => {
                  setPreviewImage(null);
                  setImage(null);
                  if (previewImage) URL.revokeObjectURL(previewImage);
                }}
              >
                <X />
              </Button>
            </div>
          )}

          {/* Comment Input */}
          <div className="mt-3 flex items-start gap-2">
            <Avatar
              src={profileData?.photo}
              alt={`${profileData?.name}`}
              size="sm"
              className="shrink-0"
            />

            <div className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white">
              <Textarea
                placeholder={`Comment as ${profileData?.name}`}
                value={commentText}
                onValueChange={setCommentText}
                minRows={1}
                maxRows={5}
                classNames={{
                  input: "text-sm leading-5",
                  inputWrapper:
                    "bg-transparent shadow-none p-0 data-[hover=true]:bg-transparent group-data-[focus=true]:bg-transparent",
                  base: "bg-transparent",
                }}
              />

              <div className="mt-1 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {/* Upload Image */}
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                    <ImageIcon size={16} />
                  </label>

                  {/* Emoji Button */}
                  <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    className="text-slate-500 hover:text-amber-500"
                  >
                    <Smile size={16} />
                  </Button>
                </div>

                <Button
                  isIconOnly
                  size="sm"
                  color="primary"
                  className="bg-[#1877f2] hover:bg-[#166fe5]"
                  isDisabled={!commentText.trim() && !image}
                  onPress={() => handleAddComment()}
                >
                  {!isLoadingCreateComment ? (
                    <Send size={16} />
                  ) : (
                    <FaHourglassEnd className="animate-spin" />
                  )}
                </Button>
              </div>
            </div>
          </div>
          {!postDetails && (
            <div className="flex gap-4">
              {showMoreComments < comments.length && (
                <button
                  className="mt-2 text-xs font-bold text-[#1877f2] hover:underline"
                  onClick={() => setShowMoreComments(showMoreComments + 4)}
                >
                  Show more comments
                </button>
              )}
              <button className="mt-2 text-xs font-bold text-[#1877f2] hover:underline">
                <Link to={`/post/${postId}`}> View all comments</Link>
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
