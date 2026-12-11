import { NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiHeart,
  FiMapPin,
  FiLock,
  FiLogOut,
} from "react-icons/fi";

const menuItems = [
  {
    name: "Profile",
    path: "/profile",
    icon: FiUser,
    end: true,
  },
  {
    name: "Orders",
    path: "/profile/orders",
    icon: FiShoppingBag,
  },
  {
    name: "Wishlist",
    path: "/profile/wishlist",
    icon: FiHeart,
  },
  {
    name: "Addresses",
    path: "/profile/addresses",
    icon: FiMapPin,
  },
  {
    name: " Password",
    path: "/profile/change-password",
    icon: FiLock,
  },
];

export default function ProfileSidebar({ onLogout }) {

  return (
    <aside className="h-fit w-full md:rounded-2xl border border-[#e9e3dc] bg-[#FDF7F0] md:p-5 shadow-sm md:w-[260px]">

      {/* Sidebar Heading */}
      <div className=" hidden md:block mb-6 border-b border-[#e9e3dc] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-[#bd5d3c]">
          Glamkudi
        </p>

        <h2 className="mt-2 text-2xl font-semibold text-[#302723]">
          My Account
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage your account
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex  gap-6 md:flex-col md:space-y-3 overflow-x-auto scrollbar-none">
        {menuItems.map(({ name, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex  flex-col md:flex-row items-center gap-3 rounded-xl px-4 py-2 text-sm transition-all duration-200 ${
                isActive
                  ? "bg-[#f7e9df] font-semibold text-[#bd5d3c]"
                  : "text-[#51443d] hover:bg-[#fff8f2] hover:text-[#bd5d3c]"
              }`
            }
          >
            <Icon size={19} />
            <span className="text-xs md:text-md">{name}</span>
          </NavLink>
        ))}

        {/* Logout */}
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 md:gap-0 rounded-xl px-4 py-3 text-sm text-red-600 transition hover:bg-red-50"
        >
          <FiLogOut size={19} />
          <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
}