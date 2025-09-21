"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { login, logout } from "@/store/authSlice";

export function UserMenu() {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <div className="flex items-center space-x-2">
      {user ? (
        <>
          <span className="text-gray-700">Hello, {user}</span>
          <button
            onClick={() => dispatch(logout())}
            className="px-2 py-1 bg-gray-700 text-white rounded"
          >
            Logout
          </button>
        </>
      ) : (
        <button
          onClick={() => dispatch(login("John Doe"))}
          className="px-2 py-1 bg-blue-600 text-white rounded"
        >
          Login
        </button>
      )}
    </div>
  );
}
