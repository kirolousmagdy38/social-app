import {
  Card,
  Avatar,
  Button,
  Chip,
  Modal,
  ModalContent,
  ModalBody,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/react";
import { Camera, Expand, Users, Mail, X } from "lucide-react";
import { useContext, useState } from "react";
import { profileContext } from "../../Contexts/ProfileContext";

export default function Profile() {
  const {
    isOpen: isProfileOpen,
    onOpen: onProfileOpen,
    onClose: onProfileClose,
  } = useDisclosure();
  const {
    isOpen: isCoverOpen,
    onOpen: onCoverOpen,
    onClose: onCoverClose,
  } = useDisclosure();

  const [coverImage, setCoverImage] = useState(null);
  const [profileImage, setProfileImage] = useState(
    "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png",
  );

  const { profileData } = useContext(profileContext);

  const handleCoverUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) setCoverImage(URL.createObjectURL(file));
  };

  const handleProfileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) setProfileImage(URL.createObjectURL(file));
  };

  return (
    <>
      <Card className="overflow-hidden shadow-lg sm:rounded-[28px] max-w-[90%] mx-auto">
        {/* Cover Image */}
        <div className="group/cover relative h-44 sm:h-52 lg:h-60">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: coverImage
                ? `url(${coverImage})`
                : "linear-gradient(112deg,#0f172a 0%,#1e3a5f 36%,#2b5178 72%,#5f8fb8 100%)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>
          {/* Radial gradients */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_24%,rgba(255,255,255,.14)_0%,rgba(255,255,255,0)_36%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(186,230,253,.22)_0%,rgba(186,230,253,0)_44%)]"></div>
          <div className="absolute -left-16 top-10 h-36 w-36 rounded-full bg-white/8 blur-3xl"></div>
          <div className="absolute right-8 top-6 h-48 w-48 rounded-full bg-[#c7e6ff]/10 blur-3xl"></div>
          <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/25 to-transparent"></div>

          {/* Add Cover Button */}
          <div className="pointer-events-none absolute right-2 top-2 z-10 flex max-w-[90%] flex-wrap items-center justify-end gap-1.5 opacity-100 transition duration-200 sm:right-3 sm:top-3 sm:max-w-none sm:gap-2 sm:opacity-0 sm:group-hover/cover:opacity-100 sm:group-focus-within/cover:opacity-100">
            <label
              onClick={onCoverOpen}
              className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-lg bg-black/45 px-2 py-1 text-[11px] font-bold text-white backdrop-blur transition hover:bg-black/60 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs"
            >
              <Camera size={13} />
              Add cover
              <input
                accept="image/*"
                className="hidden"
                type="file"
                onChange={handleCoverUpload}
              />
            </label>
          </div>
        </div>

        {/* Profile Info */}
        <div className="relative -mt-12 px-3 pb-5 sm:-mt-16 sm:px-8 sm:pb-6">
          <div className="rounded-3xl border border-white/60 bg-white/92 p-5 backdrop-blur-xl sm:p-7">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <div className="flex items-end gap-4">
                  {/* Avatar */}
                  <div className="group/avatar relative shrink-0">
                    <Avatar
                      src={profileImage}
                      alt="Profile"
                      className="h-28 w-28 border-4 border-white shadow-md ring-2 ring-[#dbeafe] cursor-zoom-in"
                      isBordered
                      onClick={onProfileOpen}
                    />

                    {/* Expand Photo */}
                    <Button
                      isIconOnly
                      size="sm"
                      variant="solid"
                      className="absolute bottom-1 left-1 h-9 w-9 bg-white text-[#1877f2] opacity-100 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 sm:opacity-0 sm:group-hover/avatar:opacity-100 sm:group-focus-within/avatar:opacity-100"
                      onPress={onProfileOpen}
                      title="View profile photo"
                      aria-label="View profile photo"
                    >
                      <Expand size={16} />
                    </Button>

                    {/* Edit Avatar */}
                    <label className="absolute bottom-1 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1877f2] text-white opacity-100 shadow-sm transition duration-200 hover:bg-[#166fe5] sm:opacity-0 sm:group-hover/avatar:opacity-100 sm:group-focus-within/avatar:opacity-100">
                      <Camera size={17} />
                      <input
                        accept="image/*"
                        className="hidden"
                        type="file"
                        onChange={handleProfileUpload}
                      />
                    </label>
                  </div>

                  {/* Name & Username */}
                  <div className="min-w-0 pb-1">
                    <h2 className="truncate text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
                      {profileData?.name}
                    </h2>
                    <p className="mt-1 text-lg font-semibold text-slate-500 sm:text-xl">
                      { profileData?.username &&'@'+profileData?.username}
                    </p>
                    <Chip
                      startContent={<Users size={13} />}
                      className="mt-3 border border-[#d7e7ff] bg-[#eef6ff] text-xs font-bold text-[#0b57d0]"
                      variant="flat"
                    >
                      Route Posts member
                    </Chip>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid w-full grid-cols-3 gap-2 lg:w-[520px]">
                <Card className="px-3 py-3 text-center shadow-none sm:px-4 sm:py-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                    Followers
                  </p>
                  <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                    0
                  </p>
                </Card>
                <Card className="px-3 py-3 text-center shadow-none sm:px-4 sm:py-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                    Following
                  </p>
                  <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                    4
                  </p>
                </Card>
                <Card className="px-3 py-3 text-center shadow-none sm:px-4 sm:py-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                    Bookmarks
                  </p>
                  <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                    2
                  </p>
                </Card>
              </div>
            </div>

            {/* About & Posts */}
            <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_.7fr]">
              {/* About */}
              <Card className="bg-slate-50 shadow-none">
                <div className="p-4">
                  <h3 className="text-sm font-extrabold text-slate-800">
                    About
                  </h3>
                  <div className="mt-3 space-y-2 text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <Mail size={15} className="text-slate-500" />
                      nugi@mailinator.com
                    </p>
                    <p className="flex items-center gap-2">
                      <Users size={15} className="text-slate-500" />
                      Active on Route Posts
                    </p>
                  </div>
                </div>
              </Card>

              {/* My posts & Saved posts */}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <Card className="border border-[#dbeafe] bg-[#f6faff] shadow-none">
                  <div className="px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#1f4f96]">
                      My posts
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900">1</p>
                  </div>
                </Card>
                <Card className="border border-[#dbeafe] bg-[#f6faff] shadow-none">
                  <div className="px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#1f4f96]">
                      Saved posts
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900">2</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Profile Modal */}
      <Modal
        isOpen={isProfileOpen}
        onClose={onProfileClose}
        size="full"
        className="bg-black/95"
        hideCloseButton
      >
        <ModalContent>
          <Button
            isIconOnly
            variant="light"
            onPress={onProfileClose}
            className="absolute right-4 top-4 z-50 h-10 w-10 rounded-full text-white hover:bg-white/20"
          >
            <X size={24} />
          </Button>

          <ModalBody className="flex items-center justify-center p-0">
            <img
              src={profileImage}
              alt="Profile fullscreen"
              className="max-h-screen max-w-full object-contain"
            />
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Cover Modal */}
      <Modal isOpen={isCoverOpen} onClose={onCoverClose}>
        <ModalContent>
          <ModalHeader>Cover Settings</ModalHeader>
          <ModalBody>
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
              <h3 className="text-lg font-extrabold text-slate-900">
                Cover post privacy
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Choose who can see the post generated for your new cover photo.
              </p>
              <div className="mt-4">
                <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-[#1877f2]">
                  <option value="public">Public</option>
                  <option value="following">Followers</option>
                  <option value="only_me">Only me</option>
                </select>
              </div>
              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  className="inline-flex items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
                  onClick={onCoverClose}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="inline-flex items-center rounded-lg bg-[#1877f2] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Save cover
                </button>
              </div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
