// src/pages/ForceChangePassword.jsx
import React, { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function ForceChangePassword() {
  const [staffId, setStaffId] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Populate staffId if available in token payload or localStorage user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user && user.staff_id) setStaffId(user.staff_id);
    // also try to decode token
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload.staff_id) setStaffId(payload.staff_id);
      } catch (e) {}
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!staffId || !oldPassword || !newPassword) {
      setError("All fields are required.");
      return;
    }
    if (newPassword !== confirm) {
      setError("New password and confirmation do not match.");
      return;
    }

    setLoading(true);
    try {
      // POST to change password endpoint in your backend.
      // Your backend changePassword expects { staff_id, oldpassword, newpassword }.
      await api.post("/api/users/change-password", {
        staff_id: staffId,
        oldpassword: oldPassword,
        newpassword: newPassword,
      });

      alert("Password changed successfully. Please login with the new password.");
      // clear stored token/user to force re-login (good practice)
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Change password error:", err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to change password. Try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const staffIdLocked = !!staffId;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white/90 shadow-xl ring-1 ring-slate-200 p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Change Default Password
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            For security, please update your password before continuing.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm">
            <span className="text-slate-700">Staff ID</span>
            <input
              value={staffId}
              onChange={(e) => setStaffId(e.target.value)}
              className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                staffIdLocked
                  ? "bg-slate-100 cursor-not-allowed border-slate-200 text-slate-500"
                  : "bg-white border-slate-300"
              }`}
              required
              disabled={staffIdLocked}
            />
            {staffIdLocked && (
              <span className="mt-1 block text-xs text-slate-400">
                Staff ID is detected from your account and cannot be changed.
              </span>
            )}
          </label>

          <label className="block text-sm">
            <span className="text-slate-700">Old (current) Password</span>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </label>

          <label className="block text-sm">
            <span className="text-slate-700">New Password</span>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </label>

          <label className="block text-sm">
            <span className="text-slate-700">Confirm New Password</span>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {loading ? "Saving..." : "Change Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
