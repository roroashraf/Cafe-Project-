"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [totalTables, setTotalTables] = useState(20);
  const [occupiedTables, setOccupiedTables] = useState(18);
  const [queue, setQueue] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch current admin data
  const fetchData = async () => {
    try {
      const res = await fetch("/api/admin");
      const data = await res.json();
      setTotalTables(data.totalTables);
      setOccupiedTables(data.occupiedTables);
      setQueue(data.queue);
    } catch (err) {
      console.error("Error fetching admin data:", err);
    }
  };

  // POST helper
  const postAction = async (body: object) => {
    try {
      setLoading(true);
      await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      await fetchData(); // refresh data after server updates
    } catch (err) {
      console.error("Error sending POST request:", err);
    } finally {
      setLoading(false);
    }
  };

  // Update cafe status
  const updateStatus = async () => {
    await postAction({
      action: "updateStatus",
      totalTables,
      occupiedTables,
    });
  };

  // Call next customer
  const nextCustomer = async () => {
    await postAction({ action: "nextCustomer" });
  };

  // Clear the queue
  const clearQueue = async () => {
    if (confirm("Are you sure you want to clear the queue?")) {
      await postAction({ action: "clearQueue" });
    }
  };

  // Auto-refresh every 5 seconds
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">☕ Cafe Admin Control Panel</h1>

      {/* STATUS CONTROL */}
      <div className="p-6 bg-gray-100 rounded-xl space-y-4">
        <h2 className="text-xl font-semibold">Cafe Status</h2>
        <div className="flex gap-4">
          <div>
            <label className="block text-sm">Total Tables</label>
            <input
              type="number"
              className="p-2 rounded border"
              value={totalTables}
              onChange={(e) => setTotalTables(Number(e.target.value))}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm">Occupied</label>
            <input
              type="number"
              className="p-2 rounded border"
              value={occupiedTables}
              onChange={(e) => setOccupiedTables(Number(e.target.value))}
              disabled={loading}
            />
          </div>
        </div>
        <button
          onClick={updateStatus}
          disabled={loading}
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          {loading ? "Updating..." : "Update Status"}
        </button>
      </div>

      {/* QUEUE MANAGEMENT */}
      <div className="p-6 bg-gray-100 rounded-xl space-y-4">
        <h2 className="text-xl font-semibold">Queue Management</h2>
        <p>People in queue: {queue.length}</p>
        <ul className="list-disc ml-6">
          {queue.map((id, idx) => (
            <li key={idx}>{id}</li>
          ))}
        </ul>
        <div className="flex gap-4">
          <button
            onClick={nextCustomer}
            disabled={loading || queue.length === 0}
            className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700 transition"
          >
            Call Next Customer
          </button>
          <button
            onClick={clearQueue}
            disabled={loading || queue.length === 0}
            className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
          >
            Clear Queue
          </button>
        </div>
      </div>
    </div>
  );
}
