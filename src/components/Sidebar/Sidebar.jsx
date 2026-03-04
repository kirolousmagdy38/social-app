// import { Card, CardBody, Listbox, ListboxItem } from "@heroui/react";
// import { Newspaper, Sparkles, Globe, Bookmark } from "lucide-react";
// import { NavLink, useLocation } from "react-router-dom";

// export default function Sidebar() {
//   const location = useLocation();

//   // Map route paths to keys
//   const pathToKey = {
//     "/": "feed",
//     "/MyPosts": "posts",
//     "/community": "community",
//     "/saved": "saved",
//   };

//   const selectedKey = pathToKey[location.pathname];

//   return (
//     <Card className="w-64 rounded-2xl shadow-sm">
//       <CardBody>
//         <Listbox
//           selectedKeys={[selectedKey]}
//           aria-label="Sidebar Navigation"
//           variant="flat"
//         >
//           <ListboxItem
//             key="feed"
//             as={NavLink}
//             to="/"
//             startContent={<Newspaper size={18} />}
//             className={({ isSelected }) =>
//               `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
//                 isSelected
//                   ? "bg-[#e7f3ff] text-[#1877f2]"
//                   : "text-slate-700 hover:bg-slate-100"
//               }`
//             }
//           >
//             Feed
//           </ListboxItem>

//           <ListboxItem
//             key="posts"
//             as={NavLink}
//             to="/MyPosts"
//             startContent={<Sparkles size={18} />}
//             className={({ isSelected }) =>
//               `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
//                 isSelected
//                   ? "bg-[#e7f3ff] text-[#1877f2]"
//                   : "text-slate-700 hover:bg-slate-100"
//               }`
//             }
//           >
//             My Posts
//           </ListboxItem>

//           <ListboxItem
//             key="community"
//             as={NavLink}
//             to="/community"
//             startContent={<Globe size={18} />}
//             className={({ isSelected }) =>
//               `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
//                 isSelected
//                   ? "bg-[#e7f3ff] text-[#1877f2]"
//                   : "text-slate-700 hover:bg-slate-100"
//               }`
//             }
//           >
//             Community
//           </ListboxItem>

//           <ListboxItem
//             key="saved"
//             as={NavLink}
//             to="/saved"
//             startContent={<Bookmark size={18} />}
//             className={({ isSelected }) =>
//               `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
//                 isSelected
//                   ? "bg-[#e7f3ff] text-[#1877f2]"
//                   : "text-slate-700 hover:bg-slate-100"
//               }`
//             }
//           >
//             Saved
//           </ListboxItem>
//         </Listbox>
//       </CardBody>
//     </Card>
//   );
// }
import { Card, CardBody, Listbox, ListboxItem } from "@heroui/react";
import { Newspaper, Sparkles, Globe, Bookmark } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const navItems = [
    { key: "/", label: "Feed", icon: Newspaper, end: true },
    { key: "/MyPosts", label: "My Posts", icon: Sparkles },
    { key: "/community", label: "Community", icon: Globe },
    { key: "/saved", label: "Saved", icon: Bookmark },
  ];

  return (
    <Card className="w-64 rounded-2xl shadow-sm">
      <CardBody className="space-y-1">
        {navItems.map(({ key, label, icon: Icon, end }) => (
          <NavLink
            key={key}
            to={key}
            end={end}
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
                isActive
                  ? "bg-[#e7f3ff] text-[#1877f2]"
                  : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </CardBody>
    </Card>
  );
}
