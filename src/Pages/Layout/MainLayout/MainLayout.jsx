import { Outlet } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";

export default function MainLayout() {
  return (
    <div>
      <Navbar />
      <main className="bg-[#E8EAEC] min-h-screen pt-15">
        <Outlet />
      </main>
    </div>
  );
}
