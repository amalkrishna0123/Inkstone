"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LuPackage,
  LuHeart,
  LuShoppingCart,
  LuGift,
  LuArrowRight,
  LuMapPin,
  LuSparkles,
  LuTruck,
  LuCircleCheck,
  LuClock,
  LuCircleX,
  LuUser,
} from "react-icons/lu";
import { TbCurrencyRupee } from "react-icons/tb";
import {
  api,
  Order,
  getLocalCart,
  getLocalWishlist,
  ScratchCard,
} from "@/src/lib/inkstone-api";

export default function DashboardOverviewPage() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [addressCount, setAddressCount] = useState(0);
  const [rewardsCount, setRewardsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("inkstone_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch {
      // ignore
    }

    async function loadDashboard() {
      try {
        const [ordersRes, wishlistRes, cartRes, addressesRes, rewardsRes] =
          await Promise.allSettled([
            api.getMyOrders(),
            api.getWishlist(),
            api.getCart(),
            api.getAddresses(),
            api.getMyScratchCards(),
          ]);

        if (ordersRes.status === "fulfilled") {
          setOrders(ordersRes.value);
        }

        if (wishlistRes.status === "fulfilled") {
          setWishlistCount(wishlistRes.value.length);
        } else {
          setWishlistCount(getLocalWishlist().length);
        }

        if (cartRes.status === "fulfilled") {
          const totalQty = cartRes.value.reduce(
            (sum, item) => sum + (item.quantity || 1),
            0
          );
          setCartCount(totalQty);
        } else {
          const localQty = getLocalCart().reduce(
            (sum, item) => sum + (item.quantity || 1),
            0
          );
          setCartCount(localQty);
        }

        if (addressesRes.status === "fulfilled") {
          setAddressCount(addressesRes.value.length);
        }

        if (rewardsRes.status === "fulfilled") {
          const activeRewards = rewardsRes.value.filter(
            (r: ScratchCard) => !r.is_redeemed
          );
          setRewardsCount(activeRewards.length);
        }
      } finally {
        setLoading(false);
      }
    }

    void loadDashboard();
  }, []);

  const initials = (user?.name || user?.email || "U")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const recentOrders = orders.slice(0, 3);
  const deliveredOrders = orders.filter(
    (o) => (o.status || "").toLowerCase() === "delivered"
  ).length;
  const totalSpent = orders.reduce(
    (sum, o) => sum + (Number(o.total) || 0),
    0
  );

  return (
    <div className="space-y-5 sm:space-y-7">
      {/* ── Welcome Header Banner ─────────────────────────────────────────── */}
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-[#f9f8f5] p-4 sm:p-5 border border-neutral-100">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-neutral-900 text-sm font-black text-[#ffea00] shadow-xs">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Account Overview
            </p>
            <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-neutral-900 truncate">
              Welcome back, {user?.name || "Customer"}
            </h1>
            {user?.email && (
              <p className="text-xs text-neutral-500 truncate">{user.email}</p>
            )}
          </div>
        </div>

        <Link
          href="/product"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#ffea00] px-4 py-2.5 text-xs font-bold text-black shadow-xs transition hover:bg-neutral-900 hover:text-[#ffea00]"
        >
          <LuSparkles className="text-sm" />
          <span>Explore Crystals</span>
          <LuArrowRight className="text-sm" />
        </Link>
      </div>

      {/* ── Live Stat Cards (Mobile-first 2x2 -> Desktop 4-col) ───────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <Link
          href="/dashboard/orders"
          className="group flex flex-col justify-between rounded-2xl border border-neutral-100 bg-[#f9f8f5] p-3.5 sm:p-5 transition hover:border-neutral-300 hover:bg-white hover:shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-neutral-600">Orders</span>
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-white text-[#4a5c3a] shadow-xs">
              <LuPackage className="text-base sm:text-lg" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="text-2xl sm:text-3xl font-black text-neutral-900">
              {loading ? "—" : orders.length}
            </p>
            <span className="text-[11px] font-medium text-neutral-400 group-hover:text-neutral-700">
              {deliveredOrders} delivered
            </span>
          </div>
        </Link>

        <Link
          href="/dashboard/wishlist"
          className="group flex flex-col justify-between rounded-2xl border border-neutral-100 bg-[#f9f8f5] p-3.5 sm:p-5 transition hover:border-neutral-300 hover:bg-white hover:shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-neutral-600">Wishlist</span>
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-white text-rose-500 shadow-xs">
              <LuHeart className="text-base sm:text-lg" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="text-2xl sm:text-3xl font-black text-neutral-900">
              {loading ? "—" : wishlistCount}
            </p>
            <span className="text-[11px] font-medium text-neutral-400 group-hover:text-neutral-700">
              Saved
            </span>
          </div>
        </Link>

        <Link
          href="/dashboard/cart"
          className="group flex flex-col justify-between rounded-2xl border border-neutral-100 bg-[#f9f8f5] p-3.5 sm:p-5 transition hover:border-neutral-300 hover:bg-white hover:shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-neutral-600">In Cart</span>
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs">
              <LuShoppingCart className="text-base sm:text-lg" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="text-2xl sm:text-3xl font-black text-neutral-900">
              {loading ? "—" : cartCount}
            </p>
            <span className="text-[11px] font-medium text-neutral-400 group-hover:text-neutral-700">
              Ready
            </span>
          </div>
        </Link>

        <div className="flex flex-col justify-between rounded-2xl border border-neutral-100 bg-[#f9f8f5] p-3.5 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-neutral-600">Rewards</span>
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-white text-amber-500 shadow-xs">
              <LuGift className="text-base sm:text-lg" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="text-2xl sm:text-3xl font-black text-neutral-900">
              {loading ? "—" : rewardsCount}
            </p>
            <span className="text-[11px] font-medium text-neutral-400">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* ── Quick Actions ─────────────────────────────────────────────────── */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2.5">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          <Link
            href="/dashboard/orders"
            className="flex items-center gap-2.5 rounded-xl border border-neutral-200/80 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-800 transition hover:border-neutral-900 hover:bg-[#f9f8f5]"
          >
            <LuTruck className="text-base text-[#4a5c3a] shrink-0" />
            <span className="truncate">Track Orders</span>
          </Link>
          <Link
            href="/dashboard/cart"
            className="flex items-center gap-2.5 rounded-xl border border-neutral-200/80 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-800 transition hover:border-neutral-900 hover:bg-[#f9f8f5]"
          >
            <LuShoppingCart className="text-base text-blue-600 shrink-0" />
            <span className="truncate">View Cart</span>
          </Link>
          <Link
            href="/dashboard/wishlist"
            className="flex items-center gap-2.5 rounded-xl border border-neutral-200/80 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-800 transition hover:border-neutral-900 hover:bg-[#f9f8f5]"
          >
            <LuHeart className="text-base text-rose-500 shrink-0" />
            <span className="truncate">Saved Items</span>
          </Link>
          <Link
            href="/product"
            className="flex items-center gap-2.5 rounded-xl border border-neutral-200/80 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-800 transition hover:border-neutral-900 hover:bg-[#f9f8f5]"
          >
            <LuSparkles className="text-base text-amber-500 shrink-0" />
            <span className="truncate">New Arrivals</span>
          </Link>
        </div>
      </div>

      {/* ── Bottom Grid: Recent Orders + Account Summary ──────────────────── */}
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        {/* Recent Orders */}
        <div className="rounded-2xl border border-neutral-100 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <h2 className="text-sm sm:text-base font-bold text-neutral-900">
              Recent Orders
            </h2>
            <Link
              href="/dashboard/orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-black"
            >
              View all <LuArrowRight className="text-xs" />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3 pt-4">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-16 animate-pulse rounded-xl bg-neutral-100"
                />
              ))}
            </div>
          ) : recentOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                <LuPackage className="text-xl" />
              </div>
              <p className="mt-3 text-sm font-semibold text-neutral-800">
                No orders placed yet
              </p>
              <p className="mt-1 text-xs text-neutral-500 max-w-xs">
                Once you place an order, you can track delivery and view invoices here.
              </p>
              <Link
                href="/product"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#ffea00] px-5 py-2 text-xs font-bold text-black hover:bg-neutral-900 hover:text-[#ffea00] transition"
              >
                Start Shopping <LuArrowRight className="text-xs" />
              </Link>
            </div>
          ) : (
            <div className="mt-3 divide-y divide-neutral-100">
              {recentOrders.map((order) => {
                const statusLower = (order.status || "").toLowerCase();
                const isDelivered = statusLower === "delivered";
                const isCancelled = statusLower === "cancelled";
                const isInTransit =
                  statusLower.includes("transit") ||
                  statusLower.includes("shipped");

                return (
                  <Link
                    key={order.id || order.order_id}
                    href="/dashboard/orders"
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0 hover:bg-[#f9f8f5] -mx-2 px-2 rounded-xl transition"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-bold text-neutral-900 truncate">
                          #{order.order_id || order.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0 ${
                            isDelivered
                              ? "bg-emerald-100 text-emerald-800"
                              : isInTransit
                              ? "bg-blue-100 text-blue-800"
                              : isCancelled
                              ? "bg-rose-100 text-rose-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {isDelivered && <LuCircleCheck className="text-[10px]" />}
                          {isInTransit && <LuTruck className="text-[10px]" />}
                          {isCancelled && <LuCircleX className="text-[10px]" />}
                          {!isDelivered && !isInTransit && !isCancelled && (
                            <LuClock className="text-[10px]" />
                          )}
                          {order.status || "Processing"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-neutral-500 truncate">
                        {order.created_at
                          ? new Date(order.created_at).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "Recent order"}
                      </p>
                    </div>

                    <div className="flex items-center font-bold text-xs sm:text-sm text-neutral-900 shrink-0">
                      <TbCurrencyRupee className="text-[#4a5c3a]" />
                      <span>{(Number(order.total) || 0).toLocaleString("en-IN")}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Account Summary */}
        <div className="rounded-2xl border border-neutral-100 bg-[#f9f8f5] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-neutral-900">
              Account Summary
            </h2>
            <div className="mt-3 space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-white p-3 border border-neutral-100">
                <span className="flex items-center gap-2 text-neutral-600">
                  <LuUser className="text-neutral-400" /> Profile
                </span>
                <span className="font-semibold text-neutral-900 truncate max-w-[140px]">
                  {user?.name || "Member"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white p-3 border border-neutral-100">
                <span className="flex items-center gap-2 text-neutral-600">
                  <LuMapPin className="text-neutral-400" /> Saved Addresses
                </span>
                <span className="font-bold text-neutral-900">
                  {loading ? "—" : addressCount}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white p-3 border border-neutral-100">
                <span className="flex items-center gap-2 text-neutral-600">
                  <TbCurrencyRupee className="text-[#4a5c3a] text-sm" /> Total Spent
                </span>
                <span className="font-bold text-neutral-900">
                  ₹{loading ? "—" : totalSpent.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/dashboard/orders"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#ffea00] hover:text-black"
          >
            <span>Manage Orders</span>
            <LuArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </div>
  );
}
