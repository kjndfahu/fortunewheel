"use client";

import React from "react";
import { useWheel } from "@/hooks/useWheel";
import { WheelSVG } from "./wheel-svg";

const FortuneWheel: React.FC = () => {
  const {
    segments,
    loading,
    error,
    rotation,
    spinning,
    result,
    balance,
    spin,
  } = useWheel();

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-2xl">▼</div>

      <div className="text-xl font-bold">
        Balance: ${balance}
      </div>

      {loading && <div className="text-lg">Loading...</div>}

      {error && <div className="text-lg text-red-500">{error}</div>}

      {!loading && !error && segments.length > 0 && (
        <WheelSVG
          segments={segments}
          rotation={rotation}
          spinning={spinning}
        />
      )}

      <button
        onClick={spin}
        disabled={spinning || loading || segments.length === 0 || balance < 100}
        className="px-4 py-2 mt-10 bg-black text-white rounded disabled:opacity-50"
      >
        {spinning ? "Spinning..." : balance < 100 ? "Not enough balance" : "Spin ($100)"}
      </button>

      {result && <div className="text-lg font-bold">{result}</div>}
    </div>
  );
};

export default FortuneWheel;
