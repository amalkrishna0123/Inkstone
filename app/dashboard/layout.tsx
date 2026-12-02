"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LuLayoutDashboard,
  LuMapPin,
  LuPackage,
  LuHeart,
  LuShoppingCart,
  LuTicket,
  LuSettings,
  LuLogOut,
} from "react-icons/lu";
import { useRouteTransition } from "@/src/components/route-transition/RouteTransitionProvider";
import { logout } from "@/src/lib/inkstone-api";
import AuthGuard from "@/src/components/auth/AuthGuard";

const sidebarLinks = [
  { name: "Overview", href: "/dashboard", icon: LuLayoutDashboard },
  { name: "Address", href: "/dashboard/address", icon: LuMapPin },
  { name: "Orders", href: "/dashboard/orders", icon: LuPackage },
  { name: "Wishlist", href: "/dashboard/wishlist", icon: LuHeart },
  { name: "Added Cart Items", href: "/dashboard/cart", icon: LuShoppingCart },
  { name: "Coupon", href: "/dashboard/coupon", icon: LuTicket },
  { name: "Settings", href: "/dashboard/settings", icon: LuSettings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { navigate } = useRouteTransition();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <AuthGuard>
      <div className="bg-[#f9f8f5] min-h-screen pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-20">
        <div className="mx-auto max-w-[1300px] px-2.5 sm:px-5">
          <div className="grid grid-cols-[56px_minmax(0,1fr)] sm:grid-cols-[64px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)] gap-2.5 sm:gap-5 lg:gap-8 items-start">

            {/* Left Sidebar: Icon-only on mobile/tablet, full labels on lg+ */}
            <aside
              aria-label="Dashboard navigation"
              className="sticky top-20 sm:top-24 lg:top-28 h-fit rounded-2xl lg:rounded-3xl bg-white p-1.5 sm:p-2 lg:p-5 shadow-sm border border-neutral-100"
            >
              <div className="hidden lg:block mb-5 px-3">
                <h2 className="text-lg font-bold tracking-[-1px] text-neutral-900">My Account</h2>
                <p className="text-xs text-neutral-500 mt-0.5">Manage your profile</p>
              </div>

              <nav className="flex flex-col items-center lg:items-stretch gap-1.5 lg:gap-1">
                {sidebarLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      title={link.name}
                      aria-label={link.name}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(link.href);
                      }}
                      className={`group flex h-10 w-10 sm:h-11 sm:w-11 lg:h-auto lg:w-full items-center justify-center lg:justify-start lg:gap-2.5 rounded-xl lg:px-3.5 lg:py-2.5 text-xs font-medium transition-all ${
                        isActive
                          ? "bg-[#ffea00] text-black font-bold shadow-xs"
                          : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
                      }`}
                    >
                      <Icon
                        className={`text-lg lg:text-base shrink-0 ${
                          isActive ? "text-black" : "text-neutral-500 group-hover:text-neutral-800"
                        }`}
                      />
                      <span className="hidden lg:inline truncate">{link.name}</span>
                    </Link>
                  );
                })}

                <div className="my-1.5 lg:my-2.5 h-px w-8 lg:w-full bg-neutral-100" />

                <button
                  type="button"
                  onClick={handleLogout}
                  title="Logout"
                  aria-label="Logout"
                  className="flex h-10 w-10 sm:h-11 sm:w-11 lg:h-auto lg:w-full items-center justify-center lg:justify-start lg:gap-2.5 rounded-xl lg:px-3.5 lg:py-2.5 text-left text-xs font-medium text-red-600 transition-colors hover:bg-red-50 cursor-pointer"
                >
                  <LuLogOut className="text-lg lg:text-base shrink-0 text-red-500" />
                  <span className="hidden lg:inline">Logout</span>
                </button>
              </nav>
            </aside>

            {/* Main Content Area */}
            <main className="min-w-0 w-full rounded-2xl sm:rounded-3xl bg-white p-3.5 sm:p-6 lg:p-8 shadow-sm border border-neutral-100/80 min-h-[500px]">
              {children}
            </main>

          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
