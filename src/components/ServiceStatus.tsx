"use client";

import { useEffect, useState } from "react";
import { API_HEALTH_URL } from "@/lib/github";

export default function ServiceStatus() {
  const [status, setStatus] = useState<"checking" | "online" | "waking">("checking");

  useEffect(() => {
    let active = true;
    fetch(API_HEALTH_URL, { method: "GET" })
      .then((res) => {
        if (!active) return;
        setStatus(res.ok ? "online" : "waking");
      })
      .catch(() => {
        if (!active) return;
        setStatus("waking");
      });
    return () => {
      active = false;
    };
  }, []);

  const badge =
    status === "online"
      ? { dot: "bg-emerald-400", text: "Cloud API Online" }
      : status === "waking"
      ? { dot: "bg-amber-400", text: "Cloud API Waking / Idle" }
      : { dot: "bg-sky-400 animate-pulse", text: "Checking API Status..." };

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#e9dfe7]">
      <span className={`h-2 w-2 rounded-full ${badge.dot}`} />
      {badge.text}
    </span>
  );
}
