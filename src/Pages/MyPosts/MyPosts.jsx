import { useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Modal, ModalContent, ModalBody, Button } from "@heroui/react";
import { X } from "lucide-react";

import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestedFriends from "../../components/SuggestedFriends/SuggestedFriends";
import { getHomeFeedPosts } from "../../services/postServices";
import PostSkeleton from "../../components/Skeletons/PostSkeleton";
import Post from "../../components/Post/Post";
import CreatePost from "../../components/CreatePost/CreatePost";
import { profileContext } from "../../Contexts/ProfileContext";

export default function MyPosts() {
  const [selectedImage, setSelectedImage] = useState(null);

  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts", "myPosts"],
    queryFn: getHomeFeedPosts,
    select: (data) => data?.data?.posts,
  });

  const { profileData } = useContext(profileContext);

  const filteredPosts = posts?.filter(
    (post) => post?.user._id === profileData?._id,
  );
  return (
    <>
      <div className="bg-gray-200">
        <div className="container pt-5">
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-1">
              <div className="sticky top-20">
                <Sidebar />
              </div>
            </div>
            <div className="col-span-2 space-y-3">
              <CreatePost />

              {isLoading ? (
                Array.from({ length: 10 }).map((_, index) => (
                  <PostSkeleton key={index} />
                ))
              ) : posts && posts.length > 0 ? (
                posts.map((post) => (
                  <Post
                    key={post._id}
                    post={post}
                    onImageClick={setSelectedImage}
                  />
                ))
              ) : (
                <div className="text-center py-10 text-gray-500 font-medium">
                  There are no  posts yet.
                </div>
              )}
            </div>

            <div className="col-span-1">
              <div className="sticky top-20">
                <SuggestedFriends />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        size="full"
        className="bg-black/95"
        hideCloseButton
      >
        <ModalContent>
          {(onClose) => (
            <>
              <Button
                isIconOnly
                variant="light"
                onPress={onClose}
                className="absolute top-4 right-4 z-50 text-white hover:bg-white/20 w-10 h-10 rounded-full"
              >
                <X className="w-6 h-6" />
              </Button>

              <ModalBody
                className="flex items-center justify-center p-0 cursor-pointer"
                onClick={onClose}
              >
                <img
                  src={selectedImage}
                  alt="post fullscreen"
                  className="max-h-screen max-w-full object-contain"
                  onClick={(e) => e.stopPropagation()}
                />
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
