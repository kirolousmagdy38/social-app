export function getCurrentTime(createdAt) {
  const now = new Date();
  const postDate = new Date(createdAt);
  const diff = Math.floor((now - postDate) / 1000);

  if (diff < 60) {
    return `${diff}s`;
  } else if (diff < 3600) {
    const minutes = Math.floor(diff / 60);
    return `${minutes}m`;
  } else if (diff < 86400) {
    const hours = Math.floor(diff / 3600);
    return `${hours}h`;
  } else if (diff < 604800) {
    const days = Math.floor(diff / 86400);
    return `${days}d`;
  } else {
    return postDate.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year:
        postDate.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  }
}
const DefaultAvatar =
  "/src/assets/Auth/296fe121-5dfa-43f4-98b5-db50019738a7.jpg";
export function getAvatar(photo) {
  return photo && photo.includes("undefined") ? DefaultAvatar : photo;
}
