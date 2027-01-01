"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.location.replace("/scrapbook.html");
  }, []);

  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", background: "#17111b", color: "#f8e9ee", fontFamily: "sans-serif" }}>
      Opening Shivam &amp; Gauri&apos;s scrapbook…
    </main>
  );
}
