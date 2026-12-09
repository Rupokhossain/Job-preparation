"use client";

import React, { useState } from "react";

const StateTrapPage = () => {
  const [count, setCount] = useState(0);

  const increaseWrong = () => {
    // TODO 1: এখানে setCount(count + 1) ৩ বার কল করে দেখো কত বাড়ে!
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const increaseRight = () => {
    // TODO 2: এখানে setCount((prev) => prev + 1) ৩ বার কল করে দেখো কত বাড়ে!

    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <div className="p-10 space-y-4">
      <h1 className="text-xl font-bold">Count: {count}</h1>
      <div className="flex gap-3">
        <button
          onClick={increaseWrong}
          className="px-4 py-2 bg-red-600 text-white rounded cursor-pointer"
        >
          Wrong +3
        </button>
        <button
          onClick={increaseRight}
          className="px-4 py-2 bg-green-600 text-white rounded cursor-pointer"
        >
          Right +3
        </button>
      </div>
    </div>
  );
};

export default StateTrapPage;
