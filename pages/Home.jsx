// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import api from "../api";

const Home = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = "/api/logs";

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await api.get(API_URL);
      setLogs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching logs:", err);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  const formatIndianDateTime = (utcString) => {
    if (!utcString) return "—";
    try {
      const date = new Date(utcString);
      if (isNaN(date.getTime())) return utcString;
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(date);
    } catch {
      return String(utcString);
    }
  };

  const fmtDuration = (d) => {
    if (d == null) return "—";
    if (typeof d === "string" || typeof d === "number") return String(d);
    if (typeof d === "object") {
      const h = d.hours ?? 0;
      const m = d.minutes ?? 0;
      const s = d.seconds ?? 0;
      const hh = String(h).padStart(2, "0");
      const mm = String(m).padStart(2, "0");
      const ss = String(s).padStart(2, "0");
      return `${hh}:${mm}:${ss}`;
    }
    return String(d);
  };

  const deleteLog = async (session_id) => {
    if (!session_id) return;
    if (!window.confirm("Delete this log?")) return;
    try {
      await api.delete(`${API_URL}/${session_id}`);
      setLogs((prev) => prev.filter((s) => s.session_id !== session_id));
    } catch (err) {
      console.error("Error deleting log:", err);
      alert(err?.response?.data?.message || "Failed to delete log.");
    }
  };

  return (
    <div className="min-h-[70vh] bg-slate-50 px-4 py-6 text-slate-900">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Session Logs
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage projector usage sessions across classrooms.
            </p>
          </div>
          {loading && (
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
              Loading…
            </span>
          )}
        </div>

        {/* Table card */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="max-h-[70vh] overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    S.No
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Staff Name
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Classroom
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Start Time
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    End Time
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Duration
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.length ? (
                  logs.map((s, i) => (
                    <tr
                      key={s.session_id ?? `${i}-${s.start_time}`}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {i + 1}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">
                        {s.staff_name ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {s.classroom_name ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {formatIndianDateTime(s.start_time)}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {formatIndianDateTime(s.end_time)}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {fmtDuration(s.duration)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => deleteLog(s.session_id)}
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
                      {loading ? "Loading…" : "No logs found."}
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

export default Home;
