import {
  Card,
  CardBody,
  Avatar,
  Button,
  Textarea,
  Select,
  SelectItem,
  Chip,
  Skeleton,
} from "@heroui/react";
import { Globe, Image as ImageIcon, Smile, Send, X } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { createPost } from "../../services/commentsServices";
import { toast } from "react-toastify";
import { profileContext } from "../../Contexts/ProfileContext";
import { useQueryClient } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
// import EmojiPicker from "emoji-picker-react";

export default function CreatePost() {
  const [isLoading, setIsLoading] = useState(false);
  const [postText, setPostText] = useState("");
  const [privacy, setPrivacy] = useState("public");
  const [previewImage, setPreviewImage] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const { profileData } = useContext(profileContext);
  const queryClient = useQueryClient();
  const location = useLocation();

  const locations = {
    "/": ["posts", "home"],
    "/community": ["posts", "community"],
    "/saved": ["posts", "SavedPosts"],
    "/MyPosts": ["posts", "myPosts"],
  };
  // const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };
  // function handleEmojiClick(emojiObject) {
  //   setPostText((prev) => prev + emojiObject.emoji);
  // }

  async function handleCreatePost() {
    try {
      setIsLoading(true);
      if (postText.trim() || selectedImage) {
        console.log("Posting:", {
          text: postText,
          image: selectedImage,
          privacy,
        });
        const formData = new FormData();
        formData.append("body", postText);
        if (selectedImage) {
          formData.append("image", selectedImage);
        }
        const data = await createPost(formData);
        console.log(data);

        // Reset form
        setPostText("");
        setSelectedImage(null);
        setPreviewImage(null);
        toast.success(data.message);
        queryClient.invalidateQueries({
          queryKey: locations[location.pathname],
        });
      }
    } catch (error) {
      console.log(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
      toast.error(error?.message || "Failed to create post");
    } finally {
      setIsLoading(false);
    }
  }

  const privacyOptions = [
    { key: "public", label: "Public" },
    { key: "following", label: "Followers" },
    { key: "only_me", label: "Only me" },
  ];
  useEffect(() => {
    return () => {
      if (previewImage) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);
  return (
    <Card className="shadow-sm">
      <CardBody className="p-4">
        {/* Header */}
        <div className="mb-3 flex items-start gap-3">
          <Avatar
            src={
              isLoading ? (
                <Skeleton className="flex rounded-full w-12 h-12" />
              ) : (
                profileData?.photo ||
                "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"
              )
            }
            alt={profileData?.name}
            size="md"
            className="shrink-0"
          />

          <div className="flex-1">
            <p className="text-base font-extrabold text-slate-900">
              {profileData?.name}
            </p>

            <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-slate-100 px-2 py-0.5">
              <Globe size={12} className="text-slate-700" />

              <Select
                size="md"
                selectedKeys={[privacy]}
                onChange={(e) => setPrivacy(e.target.value)}
                classNames={{
                  trigger:
                    "h-auto min-h-0 p-0 bg-transparent border-none shadow-none",
                  value: "text-xs font-semibold text-slate-700",
                  popoverContent: "min-w-[120px]",
                }}
                aria-label="Privacy settings"
                disallowEmptySelection
              >
                {privacyOptions.map((option) => (
                  <SelectItem key={option.key} value={option.key}>
                    {option.label}
                  </SelectItem>
                ))}
              </Select>
            </div>
          </div>
        </div>

        {/* Textarea */}
        <div className="relative">
          <Textarea
            placeholder={`What's on your mind, ${profileData?.name.split(" ")[0]}?`}
            value={postText}
            onValueChange={setPostText}
            minRows={4}
            disableAutosize={false}
            classNames={{
              base: "w-full",
              input: "text-[17px] leading-relaxed text-slate-800 resize-none",
              inputWrapper:
                "bg-slate-50 border-slate-200 data-[hover=true]:bg-slate-50 group-data-[focus=true]:bg-white group-data-[focus=true]:border-[#1877f2]",
            }}
            style={{ resize: "none" }}
          />
        </div>

        {/* Image Preview */}
        {selectedImage && (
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
                setSelectedImage(null);
                if (previewImage) URL.revokeObjectURL(previewImage);
              }}
            >
              <X />
            </Button>
          </div>
        )}

        {/* Footer */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
          <div className="relative flex items-center gap-2">
            {/* Photo Button */}
            <label className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
              <ImageIcon size={18} className="text-emerald-600" />
              <span className="hidden sm:inline">Photo/video</span>
              <input
                accept="image/*"
                className="hidden"
                type="file"
                onChange={handleImageUpload}
              />
            </label>

            {/* Feeling Button */}
            <Button
              variant="light"
              className="flex items-center gap-2 text-sm font-semibold text-slate-600"
              // onPress={() => setShowEmojiPicker((prev) => !prev)}
              startContent={<Smile size={18} className="text-amber-500" />}
            >
              <span className="hidden sm:inline">Feeling/activity</span>
              {/* {showEmojiPicker && (
                <div className="absolute z-50 mt-2">
                  <EmojiPicker onEmojiClick={handleEmojiClick} />
                </div>
              )} */}
            </Button>
          </div>

          {/* Post Button */}
          <div className="flex items-center gap-3">
            <Button
              isLoading={isLoading}
              color="primary"
              className="bg-[#1877f2] font-extrabold hover:bg-[#166fe5]"
              isDisabled={isLoading || (!postText.trim() && !selectedImage)}
              onPress={handleCreatePost}
              endContent={<Send size={16} />}
            >
              Post
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
