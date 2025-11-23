// src/pages/Button.jsx
import React, { useEffect, useState } from "react";
import api from "../api";
import { useParams, useNavigate } from "react-router-dom";

const Button = () => {
  const { projectorId } = useParams();
  const [buttons, setButtons] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", hexCode: "" });
  const navigate = useNavigate();

  useEffect(() => {
    if (!projectorId) {
      navigate("/projector");
      return;
    }
    fetchButtons();
  }, [projectorId]);

  const fetchButtons = async () => {
    try {
      const res = await api.get(`/api/buttons/projector/${projectorId}`);
      setButtons(res.data);
    } catch (err) {
      console.error("Error fetching buttons:", err);
      setButtons([]);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/buttons", {
        name: formData.name,
        hex_code: formData.hexCode,
        projector_id: Number(projectorId),
        row: null,
        column: null,
        column_span: null,
        colour: null,
      });
      setButtons((prev) => [...prev, res.data]);
      setFormData({ name: "", hexCode: "" });
      setShowForm(false);
    } catch (err) {
      console.error("Error adding button:", err);
      alert(err?.response?.data?.message || "Failed to add button.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this button?")) return;
    try {
      await api.delete(`/api/buttons/${id}`);
      setButtons((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error("Error deleting button:", err);
      alert(err?.response?.data?.message || "Failed to delete button.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Projector {projectorId}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage IR button mappings and hex codes for this projector.
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <span className="text-lg leading-none">＋</span>
            Add Button
          </button>
        </div>

        {/* Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
            <div className="w-full max-w-md transform rounded-xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 transition-all duration-150 ease-out">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Add New Button
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Map a new remote button to a hex code.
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
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="name"
                    className="text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Power, Volume Up"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="hexCode"
                    className="text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Hex Code
                  </label>
                  <input
                    id="hexCode"
                    name="hexCode"
                    value={formData.hexCode}
                    onChange={handleChange}
                    placeholder="e.g. 0x1AE5"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-mono"
                  />
                </div>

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
                    Add Button
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Table Card */}
        <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="max-h-[70vh] overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
                  {["S.No", "Name", "Hex Code", "Action"].map((header) => (
                    <th
                      key={header}
                      className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
                        header === "Action" ? "text-right" : ""
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {buttons.length ? (
                  buttons.map((btn, idx) => (
                    <tr
                      key={btn.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">
                        {btn.name}
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-700">
                        {btn.hex_code}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleDelete(btn.id)}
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
                      No buttons found. Click{" "}
                      <span className="font-medium text-blue-600">
                        “Add Button”
                      </span>{" "}
                      to create one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer action */}
        <div className="mt-6 flex justify-start">
          <button
            onClick={() => navigate("/projector")}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
          >
            ⟵ Back to Projector List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Button;
