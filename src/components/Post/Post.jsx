import { Card } from "@heroui/react";
import { useState, useRef, useEffect } from "react";

import PostHeader from "../PostCard/PostHeader";
import PostBody from "../PostCard/PostBody";
import PostFooter from "../PostCard/PostFooter";

export default function Post({ post, onImageClick }) {
  const [options, setOptions] = useState(false);
  const optionsRef = useRef(null);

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

  return (
    <Card className="max-w-full shadow-sm">
      <PostHeader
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
        onOpen={() => onImageClick(post?.image)} // 🔥 changed
      />

      <PostFooter
        topComment={post?.topComment}
        commentCreatorname={post?.topComment?.commentCreator?.name}
        topCommentcontent={post?.topComment?.content}
        commentCreatorphoto={post?.topComment?.commentCreator?.photo}
        postId={post?._id}
      />
    </Card>
  );
}
