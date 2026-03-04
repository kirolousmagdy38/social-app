import { Outlet } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";

export default function UserLayout() {
  return (
    <div>
      <Navbar/>
      <main className="bg-[#E8EAEC] min-h-screen pt-20">
        <Outlet />
      </main>
    </div>
  );
}
