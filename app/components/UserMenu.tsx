"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { logout } from "@/store/authSlice";
import Link from "next/link";

export function UserMenu() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();

  if (!user) {
    return (
      <div className="flex items-center space-x-2">
        <Link
          href="/login"
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4">
      <span className="font-medium text-gray-800">Hello, {user}</span>
      <button
        onClick={() => dispatch(logout())}
        className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-800"
      >
        Logout
      </button>
    </div>
  );
}
