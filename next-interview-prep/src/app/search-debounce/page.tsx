"use client";

import React, { useEffect, useState } from "react";

const SearchDebouncePage = () => {
  const [query, setQuery] = useState("");
  const [debouncedResult, setDebouncedResult] = useState("");

  useEffect(() => {
    // ১. ইউজার টাইপ করার পর ৬০০ms অপেক্ষা করার টাইমার
    const timer = setTimeout(() => {
      setDebouncedResult(query);

      if (query.trim() !== "") {
        console.log("API কল হলো:", query);
      }
    }, 600);

    // ২. Cleanup ফাংশন: ৬০০ms পার হওয়ার আগেই পরের অক্ষর চাপলে আগের টাইমার বাতিল!

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <div className="p-10 space-y-4 max-w-md">
      <h1 className="text-xl font-bold">Debounced Search Practice</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="দ্রুত টাইপ করো..."
        className="w-full p-2 border rounded"
      />
      <p>
        এখন টাইপ করছো: <strong>{query}</strong>
      </p>
      <p className="text-green-600">
        API-তে গেল: <strong>{debouncedResult}</strong>
      </p>
    </div>
  );
};

export default SearchDebouncePage;
