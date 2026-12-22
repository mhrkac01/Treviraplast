import Navbar from "./Navbar";
import Footer from "./Footer"
import { Outlet } from "react-router-dom";
import ScrollToTop from "../functional/ScrollToTop";

export default function MainLayout() {
  return (
    <div className="relative min-h-screen">
      <ScrollToTop />
      {/* Navbar floats on top of the orange hero */}
      <div className="absolute inset-x-0 top-0 z-20">
        <Navbar />
      </div>

      {/* Page content */}
      <main>
        <Outlet />
      </main>

      <div>
        <Footer></Footer>
      </div>
    </div>
  );
}