"use client";
import { useEffect, useState } from "react";

type Connection = {
  _id?: string;
  name: string;
  linkedin: string;
  description?: string;
};

export default function ConnectPage() {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [form, setForm] = useState({ name: "", linkedin: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchConnections() {
    const res = await fetch("/api/connections");
    const data = await res.json();
    if (Array.isArray(data)) {
      setConnections(data);
    } else {
      setError(data.error || "Failed to load connections");
      setConnections([]);
    }
  }

  useEffect(() => {
    fetchConnections();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/connections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      const err = await res.json();
      setError(err.error || "Submission failed");
      setLoading(false);
      return;
    }
    setForm({ name: "", linkedin: "", description: "" });
    await fetchConnections();
    setLoading(false);
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="mb-4">
        <a href="/" className="btn bg-gray-200 hover:bg-gray-300 text-gray-700">← Back</a>
      </div>
      <h1 className="text-3xl font-bold mb-6 text-center">Cursor Estonia Networking</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-neutral-900 rounded-lg shadow p-6 flex flex-col gap-4 mb-10"
      >
        <input
          className="border rounded px-3 py-2"
          placeholder="Your Name"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          required
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="LinkedIn URL"
          value={form.linkedin}
          onChange={e => setForm(f => ({ ...f, linkedin: e.target.value }))}
          required
        />
        <textarea
          className="border rounded px-3 py-2"
          placeholder="Short Description (optional)"
          value={form.description}
          onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white rounded px-4 py-2 font-medium hover:bg-blue-700 transition-colors"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Connect"}
        </button>
        {error && <div className="text-red-600">{error}</div>}
      </form>
      <div>
        <h2 className="text-xl font-semibold mb-4">Attendees</h2>
        <ul className="space-y-4">
          {connections.length === 0 && !error && (
            <li className="text-neutral-500">No attendees yet.</li>
          )}
          {connections.map && connections.map((c, i) => (
            <li
              key={c._id ?? i}
              className="bg-neutral-100 dark:bg-neutral-800 rounded-lg p-4 shadow flex flex-col gap-1"
            >
              <span className="font-bold text-lg">{c.name}</span>
              <a
                href={c.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {c.linkedin}
              </a>
              {c.description && (
                <span className="text-neutral-600 dark:text-neutral-300">{c.description}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
