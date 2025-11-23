// src/pages/User.jsx
import React, { useState, useEffect } from "react";
import api from "../api";

const User = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    staffId: "",
    name: "",
    role: "",
    designation: "",
    mail: "",
  });

  useEffect(() => {
    api
      .get("/api/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .post("/api/users", {
        name: formData.name,
        staff_id: formData.staffId,
        role: formData.role,
        designation: formData.designation,
        mail: formData.mail,
      })
      .then((res) => {
        setUsers([...users, res.data]);
        setFormData({
          staffId: "",
          name: "",
          role: "",
          designation: "",
          mail: "",
        });
        setShowForm(false);
      })
      .catch((err) => console.error("Error adding user:", err));
  };

  const handleDelete = (id) => {
    api
      .delete(`/api/users/${id}`)
      .then(() => setUsers(users.filter((u) => u.id !== id)))
      .catch((err) => console.error("Error deleting user:", err));
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Users
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage staff accounts, roles, and contact information.
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <span className="text-lg leading-none">＋</span>
            Add User
          </button>
        </div>

        {/* Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 transform transition-all duration-150 ease-out scale-100">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Add New User
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Fill in the details to create a new staff account.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="ml-3 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {["staffId", "name", "role", "designation", "mail"].map(
                  (field) => (
                    <div key={field} className="flex flex-col gap-1">
                      <label
                        htmlFor={field}
                        className="text-xs font-medium uppercase tracking-wide text-slate-500"
                      >
                        {field === "staffId"
                          ? "Staff ID"
                          : field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      <input
                        id={field}
                        type={field === "mail" ? "email" : "text"}
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        placeholder={
                          field === "staffId"
                            ? "e.g. ST1234"
                            : field === "mail"
                            ? "name@example.com"
                            : `Enter ${field}`
                        }
                      />
                    </div>
                  )
                )}

                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
                  >
                    Add User
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Table Card */}
        <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="max-h-[70vh] overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    S.No
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Staff ID
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Name
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Role
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Designation
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Mail
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.length ? (
                  users.map((u, i) => (
                    <tr
                      key={u.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {i + 1}
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-700">
                        {u.staff_id}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">
                        {u.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {u.role}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {u.designation}
                      </td>
                      <td className="px-4 py-3 text-sm text-blue-600">
                        {u.mail}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600 transition hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-6 text-center text-sm text-slate-500"
                    >
                      No users found. Click{" "}
                      <span className="font-medium text-blue-600">
                        “Add User”
                      </span>{" "}
                      to create one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
