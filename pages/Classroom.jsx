// src/pages/Classroom.jsx
import React, { useState, useEffect } from "react";
import api from "../api";

const Classroom = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", projectorId: "" });
  const [loading, setLoading] = useState(false);

  const API_URL = "/api/class";

  useEffect(() => {
    loadClassrooms();
  }, []);

  const loadClassrooms = async () => {
    try {
      const res = await api.get(API_URL);
      setClassrooms(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching classrooms:", err);
      setClassrooms([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name: formData.name.trim(),
      projector_id:
        formData.projectorId === "" || formData.projectorId == null
          ? null
          : Number(formData.projectorId),
    };

    if (!payload.name) {
      alert("Please enter a classroom name.");
      setLoading(false);
      return;
    }

    try {
      const res = await api.post(API_URL, payload);
      setClassrooms((prev) => [...prev, res.data]);
      setFormData({ name: "", projectorId: "" });
      setShowForm(false);
    } catch (err) {
      console.error("Error adding classroom:", err);
      alert(err?.response?.data?.message || "Failed to add classroom.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this classroom?")) return;
    try {
      await api.delete(`${API_URL}/${id}`);
      setClassrooms((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Error deleting classroom:", err);
      alert(err?.response?.data?.message || "Failed to delete classroom.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Classrooms
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage classroom names and their assigned projectors.
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <span className="text-lg leading-none">＋</span>
            Add Classroom
          </button>
        </div>

        {/* Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
            <div className="w-full max-w-md transform rounded-xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 transition-all duration-150 ease-out">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Add New Classroom
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Create a classroom and optionally link a projector.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setFormData({ name: "", projectorId: "" });
                  }}
                  className="ml-3 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="name"
                    className="text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Classroom Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. CSE Lab 101"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="projectorId"
                    className="text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Projector ID (optional)
                  </label>
                  <input
                    id="projectorId"
                    name="projectorId"
                    value={formData.projectorId}
                    onChange={handleChange}
                    placeholder="Numeric ID, optional"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                  <p className="mt-1 text-xs text-slate-400">
                    Leave empty if this classroom doesn&apos;t have a
                    projector linked yet.
                  </p>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setFormData({ name: "", projectorId: "" });
                    }}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:bg-blue-400"
                  >
                    {loading ? "Saving..." : "Add Classroom"}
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
                  {["S.No", "Name", "Projector ID", "Action"].map((h) => (
                    <th
                      key={h}
                      className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
                        h === "Action" ? "text-right" : ""
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {classrooms.length ? (
                  classrooms.map((c, i) => (
                    <tr
                      key={c.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {i + 1}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">
                        {c.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {c.projector_id ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleDelete(c.id)}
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
                      colSpan="4"
                      className="px-4 py-6 text-center text-sm text-slate-500"
                    >
                      No classrooms found. Click{" "}
                      <span className="font-medium text-blue-600">
                        “Add Classroom”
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

export default Classroom;
