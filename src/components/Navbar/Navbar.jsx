import { NavLink, useLocation } from "react-router-dom";
import { LuHouse, LuUser, LuMessageCircle, LuMenu } from "react-icons/lu";
import { useContext, useEffect, useRef, useState } from "react";
import { getMyProfile } from "../../services/authServices";
import { authContext } from "../../Contexts/AuthContext";
import { profileContext } from "../../Contexts/ProfileContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const [userInformation, setUserInformation] = useState(null);
  const { setUserToken } = useContext(authContext);
  const { profileData } = useContext(profileContext);
  const location = useLocation();
  const activeLocations = ["/", "/MyPosts", "/community", "/saved"];
  function handleLogout() {
    localStorage.removeItem("token");
    setUserToken(null);
  }

  function handleClickOutside(event) {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setOpen(false);
    }
  }

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    setUserInformation(profileData);
  }, [profileData]);

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-2 py-1.5 sm:gap-3 sm:px-3">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <svg
            width={45}
            height={45}
            viewBox="0 0 128 128"
            className="flex justify-center items-center"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background */}
            <defs>
              <linearGradient id="blueGradient" x1={0} y1={0} x2={128} y2={128}>
                <stop offset="0%" stopColor="#1f6fe5" />
                <stop offset="100%" stopColor="#4aa3ff" />
              </linearGradient>
            </defs>
            <rect width={128} height={128} rx={28} fill="url(#blueGradient)" />
            {/* Chat Bubble */}
            <path
              d="M38 40C38 33.3726 43.3726 28 50 28H78C84.6274 28 90 33.3726 90 40V64C90 70.6274 84.6274 76 78 76H63L50 88V76H50C43.3726 76 38 70.6274 38 64V40Z"
              fill="white"
            />
            {/* Route Path */}
            <path
              d="M54 48C54 45.7909 55.7909 44 58 44C60.2091 44 62 45.7909 62 48C62 50.2091 60.2091 52 58 52C55.7909 52 54 50.2091 54 48Z"
              fill="#1f6fe5"
            />
            <path
              d="M66 60C66 57.7909 67.7909 56 70 56C72.2091 56 74 57.7909 74 60C74 62.2091 72.2091 64 70 64C67.7909 64 66 62.2091 66 60Z"
              fill="#1f6fe5"
            />
            <path
              d="M58 48C63 48 65 54 70 60"
              stroke="#1f6fe5"
              strokeWidth={3}
              strokeLinecap="round"
            />
          </svg>

          <p className="hidden text-xl font-extrabold text-slate-900 sm:block">
            Social Posts
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex min-w-0 items-center gap-1 overflow-x-hidden rounded-2xl border border-slate-200 bg-slate-50/90 px-1 py-1 sm:px-1.5">
          <NavLink
            to="/"
            className={() => {
              const isCurrentlyActive = activeLocations.includes(
                location.pathname,
              );
              return `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-extrabold ${
                isCurrentlyActive
                  ? "bg-white text-[#1f6fe5]"
                  : "text-slate-600 hover:bg-white/90 hover:text-slate-900"
              }`;
            }}
          >
            <LuHouse size={20} />
            <span className="hidden sm:inline">Feed</span>
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex  items-center gap-2 rounded-xl px-3 py-2 text-sm font-extrabold   ${
                isActive
                  ? " bg-white text-[#1f6fe5]"
                  : "text-slate-600 hover:bg-white/90 hover:text-slate-900"
              }`
            }
          >
            <LuUser size={20} />
            <span className="hidden sm:inline">Profile</span>
          </NavLink>

          <NavLink
            to="/notifications"
            className={({ isActive }) =>
              `flex  items-center gap-2 rounded-xl px-3 py-2 text-sm font-extrabold   ${
                isActive
                  ? " bg-white text-[#1f6fe5]"
                  : "text-slate-600 hover:bg-white/90 hover:text-slate-900"
              }`
            }
          >
            <LuMessageCircle size={20} />
            <span className="hidden sm:inline">Notifications</span>
          </NavLink>
        </nav>

        {/* User Menu */}
        <div
          className="relative"
          onClick={() => {
            // handleClickOutside(e);
            setOpen((prev) => !prev);
          }}
          ref={menuRef}
        >
          <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2 py-1.5 transition hover:bg-slate-100">
            <img
              src={
                userInformation?.photo ||
                "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"
              }
              alt="User Avatar"
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="hidden max-w-35 truncate text-sm font-semibold text-slate-800 md:block">
              {userInformation?.name || "User Name"}
            </span>
            <LuMenu size={15} className="text-slate-500" />
          </button>

          {open && (
            <div className="absolute right-0 z-50 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
              <NavLink to={"/profile"}>
                <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-user"
                    aria-hidden="true"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  Profile
                </button>
              </NavLink>

              <NavLink to={"/settings"}>
                <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-settings"
                    aria-hidden="true"
                  >
                    <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  Settings
                </button>
              </NavLink>
              <div className="my-1 border-t border-slate-200"></div>

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
