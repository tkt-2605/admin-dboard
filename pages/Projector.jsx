// src/pages/Projector.jsx
import React, { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Projector = () => {
  const [projectors, setProjectors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    protocol: "",
    bits: "",
    frequency: "",
  });

  const navigate = useNavigate();
  const API_URL = "/api/projectors";

  useEffect(() => {
    api
      .get(API_URL)
      .then((res) => setProjectors(res.data))
      .catch((err) => console.error("Error fetching projectors:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .post(API_URL, {
        name: formData.name,
        protocol: formData.protocol,
        bits: formData.bits,
        frequency: formData.frequency,
      })
      .then((res) => {
        setProjectors((prev) => [...prev, res.data]);
        setFormData({ name: "", protocol: "", bits: "", frequency: "" });
        setShowForm(false);
      })
      .catch((err) => console.error("Error adding projector:", err));
  };

  const handleDelete = (id) => {
    api
      .delete(`${API_URL}/${id}`)
      .then(() => setProjectors((prev) => prev.filter((p) => p.id !== id)))
      .catch((err) => console.error("Error deleting projector:", err));
  };

  const handleViewButtons = (id) => {
    if (!id) {
      console.error("handleViewButtons called with undefined id");
      return;
    }
    navigate(`/buttons/${id}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Projectors
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage projector IR formats, protocols, and linked buttons.
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <span className="text-lg leading-none">＋</span>
            Add Projector
          </button>
        </div>

        {/* Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
            <div className="w-full max-w-md transform rounded-xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 transition-all duration-150 ease-out">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Add New Projector
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Configure the IR protocol and basic details.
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
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Epson X200"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="protocol"
                    className="text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Protocol
                  </label>
                  <input
                    id="protocol"
                    name="protocol"
                    type="text"
                    value={formData.protocol}
                    onChange={handleChange}
                    placeholder="e.g. NEC, PWM, PDM"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="bits"
                      className="text-xs font-medium uppercase tracking-wide text-slate-500"
                    >
                      Bits
                    </label>
                    <input
                      id="bits"
                      name="bits"
                      type="text"
                      value={formData.bits}
                      onChange={handleChange}
                      placeholder="e.g. 32"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="frequency"
                      className="text-xs font-medium uppercase tracking-wide text-slate-500"
                    >
                      Frequency
                    </label>
                    <input
                      id="frequency"
                      name="frequency"
                      type="text"
                      value={formData.frequency}
                      onChange={handleChange}
                      placeholder="e.g. 38 kHz"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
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
                    Add Projector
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
                  {[
                    "S.No",
                    "Projector ID",
                    "Name",
                    "Protocol",
                    "Bits",
                    "Frequency",
                    "Buttons",
                    "Action",
                  ].map((h) => (
                    <th
                      key={h}
                      className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
                        h === "Buttons" || h === "Action" ? "text-right" : ""
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projectors.length ? (
                  projectors.map((p, i) => (
                    <tr
                      key={p.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {i + 1}
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-700">
                        {p.id}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">
                        {p.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {p.protocol}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {p.bits}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {p.frequency}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleViewButtons(p.id)}
                          className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 transition hover:bg-emerald-100"
                        >
                          View Buttons
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleDelete(p.id)}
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
                      colSpan="8"
                      className="px-4 py-6 text-center text-sm text-slate-500"
                    >
                      No projectors found. Click{" "}
                      <span className="font-medium text-blue-600">
                        “Add Projector”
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

export default Projector;
