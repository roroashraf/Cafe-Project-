"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";

export default function Hero() {
  const [status, setStatus] = useState<any>(null);
  const [queue, setQueue] = useState<string[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [position, setPosition] = useState<number | null>(null);
  const [requested, setRequested] = useState(false);
  const [wasInQueue, setWasInQueue] = useState(false);

  // Fetch cafe status and queue
  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/cafe-status");
      const data = await res.json();
      setStatus(data);

      const queueRes = await fetch("/api/queue");
      const queueData = await queueRes.json();
      setQueue(queueData.queue);
    } catch (err) {
      console.error("Error fetching status:", err);
    }
  };

  // Initialize userId
  useEffect(() => {
    let stored = localStorage.getItem("waitUser");
    if (!stored) {
      stored = "user-" + Math.floor(Math.random() * 999999);
      localStorage.setItem("waitUser", stored);
    }
    setUserId(stored);

    fetchStatus();
    const interval = setInterval(fetchStatus, 3000); // faster polling
    return () => clearInterval(interval);
  }, []);

  // Update queue position & detect table ready
  useEffect(() => {
    if (!userId) return;

    const idx = queue.indexOf(userId);

    if (idx >= 0) {
      setPosition(idx + 1); // 1-based position
      setWasInQueue(true);  // user is now in queue
    }

    if (idx === -1 && requested && wasInQueue) {
      // Only trigger notification if user was previously in queue
      alert("Your table is now ready!");
      setRequested(false);
      setPosition(null);
      setWasInQueue(false);
      localStorage.removeItem("waitUser");
    }
  }, [queue, userId, requested, wasInQueue]);

  // Request a table
  const requestTable = async () => {
    if (!userId) return;

    await fetch("/api/queue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerId: userId }),
    });

    setRequested(true);
    alert("You have been added to the waiting list!");
    fetchStatus();
  };

  // Determine cafe status badge
  let message = "Loading...";
  let color = "gray";
  let waitTime = "Calculating...";
  let isFull = false;
  let freeTables = 0;

  if (status) {
    const { totalTables, occupiedTables } = status;
    freeTables = totalTables - occupiedTables;
    const ratio = occupiedTables / totalTables;

    if (ratio === 1) {
      isFull = true;
      message = "Full — waiting required";
      color = "#dc2626";
      waitTime = "Estimated wait: 10–20 minutes";
    } else if (ratio >= 0.6) {
      message = `Busy — ${freeTables} tables left`;
      color = "#ca8a04";
      waitTime = "Estimated wait: 5–10 minutes";
    } else {
      message = `Empty — ${freeTables} available`;
      color = "#16a34a";
      waitTime = "No waiting time";
    }
  }

  return (
    <div className="relative h-[80vh] w-full overflow-hidden">

      {/* STATUS BADGE */}
      <div
        className={clsx(
          "absolute top-6 right-6 px-5 py-3 rounded-xl text-white font-semibold shadow-lg z-20 transition-all duration-300",
          isFull && "animate-pulse bg-red-700 shadow-red-500 shadow-xl scale-105"
        )}
        style={{ backgroundColor: !isFull ? color : undefined }}
      >
        <div className="text-lg">{message}</div>
        <div className="text-sm opacity-80">{waitTime}</div>
        {/* Live available tables */}
        <div className="text-sm opacity-80 mt-1">
          Available tables: {freeTables}
        </div>
        {/* Queue position */}
        {requested && position !== null && position > 0 && (
          <div className="text-sm opacity-80 mt-1">
            Your position in queue: {position}
          </div>
        )}
      </div>

      {/* Request Table Button */}
      <button
        onClick={requestTable}
        disabled={requested || freeTables > 0} // disable if already waiting or tables free
        className="absolute bottom-6 right-6 bg-[#5B0000] text-white px-5 py-3 rounded-lg shadow-xl font-semibold hover:bg-gray-200 transition z-20 disabled:opacity-50"
      >
        {requested ? "Waiting for table..." : "Request a Table"}
      </button>

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center parallax transition-opacity duration-1000"
        style={{
          backgroundImage: "url('/cafe-bg.jpg')",
          filter: "blur(4px) brightness(0.75) saturate(1.2)",
        }}
      />
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <h1 className="text-6xl md:text-7xl font-bold text-white drop-shadow-lg animate-fade-in">
          ּٵﯡڃــٻــڼــېْ
        </h1>
      </div>
    </div>
  );
}




