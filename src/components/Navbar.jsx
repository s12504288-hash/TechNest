import { NavLink } from "react-router-dom";
import {
  Home,
  Grid2X2,
  Info,
  ShoppingBag,
} from "lucide-react";

function Navbar() {
  const links = [
    { name: "Home Page", path: "/", icon: Home },
    { name: "Categories", path: "/categories", icon: Grid2X2 },
    { name: "About", path: "/about", icon: Info },
    { name: "Orders", path: "/orders", icon: ShoppingBag },
  ];

  return (
    <nav className="flex flex-wrap justify-between items-center gap-4 px-6 md:px-10 py-4 bg-white border-b border-[#E5E5E5]">

      {/* LOGO */}
      <NavLink to="/" className="no-underline">
        <div className="border border-[#E5E5E5] rounded-xl px-5 py-2 shadow-sm">
          <h2 className="text-2xl font-bold text-[#1D1D1F]">
            Tech<span className="text-[#86868B]">Nest</span>
          </h2>
        </div>
      </NavLink>

      {/* NAVIGATION LINKS */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
        {links.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 md:px-4 py-3 rounded-xl border transition-all duration-300 ${
                  isActive
                    ? "bg-[#F5F5F7] border-[#1D1D1F] text-[#1D1D1F]"
                    : "bg-white border-[#E5E5E5] text-[#666666] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
                }`
              }
            >
              <Icon size={19} strokeWidth={1.8} />
              <span className="text-sm font-medium">
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </div>

    </nav>
  );
}

export default Navbar;