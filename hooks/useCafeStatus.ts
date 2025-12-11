"use client";

import { useEffect, useState } from "react";

export function useCafeStatus() {
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      const res = await fetch("/api/cafe-status");
      const data = await res.json();
      setStatus(data);
    };

    fetchStatus();

    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  return status;
}
