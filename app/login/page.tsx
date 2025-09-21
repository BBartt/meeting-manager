"use client";

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { loginUser, logout } from "@/store/authSlice";
import { useState } from "react";

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, token, loading } = useSelector((s: RootState) => s.auth);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    dispatch(loginUser({ username, password }));
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      {user ? (
        <div>
          <p>Logged in as {user}</p>
          <button
            onClick={() => dispatch(logout())}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded"
          >
            Logout
          </button>
        </div>
      ) : (
        <>
          <h2 className="text-xl font-bold mb-4">Login</h2>
          <input
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border rounded p-2 mb-2"
          />
          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded p-2 mb-2"
          />
          <button
            onClick={handleLogin}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </>
      )}
    </div>
  );
}
