import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSinglePost } from "../../services/postServices";
import PostSkeleton from "../../components/Skeletons/PostSkeleton";
import {
  Button,
  Card,
  Modal,
  ModalContent,
  useDisclosure,
} from "@heroui/react";
import PostHeader from "../../components/PostCard/PostHeader";
import PostBody from "../../components/PostCard/PostBody";
import PostFooter from "../../components/PostCard/PostFooter";
import { IoArrowBack } from "react-icons/io5";

export default function PostDetails() {
  const [post, setPost] = useState(null);
  const { id } = useParams();
  async function fetchPostDetails(postId) {
    const { data } = await getSinglePost(postId);
    setPost(data.post);
  }
  const navigate = useNavigate();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [options, setOptions] = useState(false);
  const optionsRef = useRef(null);
  const modalRef = useRef(null);

  // Close options when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (optionsRef.current && !optionsRef.current.contains(event.target)) {
        setOptions(false);
      }
    };

    if (options) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [options]);

  // Close modal when clicking outside the image
  const handleModalBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  useEffect(() => {
    fetchPostDetails(id);
  }, [id]);
  return (
    <>
      {post ? (
        <>
          <div className="pt-5  max-w-2xl mx-auto space-y-3">
            <Button
              onPress={() => navigate(-1)}
              className="bg-white shadow-sm flex  items-center gap-2 rounded-2xl
              border border-slate-200 px-3 py-2 text-sm font-bold
               text-slate-700 transition hover:bg-slate-50"
            >
              <IoArrowBack />
              Back
            </Button>
            <Card className="  shadow-sm">
              <PostHeader
                className=""
              userId={post?.user._id}
               _id={post?._id}
                photo={post?.user?.photo}
                name={post?.user.name}
                username={post?.user?.username}
                createdAt={post?.createdAt}
                privacy={post?.privacy}
                body={post?.body}
                optionsRef={optionsRef}
                options={options}
                setOptions={setOptions}
              />
              <PostBody
                _id={post?._id}
                commentsCount={post?.commentsCount}
                sharesCount={post?.sharesCount}
                likesCount={post?.likesCount}
                image={post?.image}
                onOpen={onOpen}
              />

              <PostFooter
                topComment={post?.topComment}
                commentCreatorname={post?.topComment?.commentCreator?.name}
                topCommentcontent={post?.topComment?.content}
                commentCreatorphoto={post?.topComment?.commentCreator?.photo}
                postDetails={true}
                postId={id}
              />
            </Card>

            {/* Image Modal/Lightbox */}
            <Modal
              isOpen={isOpen}
              onClose={onClose}
              size="full"
              className="bg-black/95"
              hideCloseButton
              closeButton={<></>}
            >
              <ModalContent>
                {(onClose) => (
                  <>
                    {/* Close Button */}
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
                      onClick={handleModalBackdropClick}
                    >
                      <img
                        src={post.image}
                        alt="post fullscreen"
                        className="max-h-screen max-w-full object-contain cursor-default"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </ModalBody>
                  </>
                )}
              </ModalContent>
            </Modal>
          </div>
        </>
      ) : (
        <div className="max-w-2xl mx-auto">
          <PostSkeleton />
        </div>
      )}
    </>
  );
}
