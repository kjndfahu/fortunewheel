import React from "react";
import { WheelSegment } from "@/lib/api";

const COLORS = ["#f87171", "#60a5fa", "#34d399", "#fbbf24", "#a78bfa", "#fb923c"];

interface WheelSVGProps {
  segments: WheelSegment[];
  rotation: number;
  spinning: boolean;
  size?: number;
}

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

export function WheelSVG({ segments, rotation, spinning, size = 300 }: WheelSVGProps) {
  const center = size / 2;
  const radius = center;
  const anglePerSegment = segments.length > 0 ? 360 / segments.length : 0;

  const getColor = (i: number) => COLORS[i % COLORS.length];

  const createPath = (startAngle: number, endAngle: number) => {
    const start = polarToCartesian(center, center, radius, endAngle);
    const end = polarToCartesian(center, center, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

    return [
      `M ${center} ${center}`,
      `L ${start.x} ${start.y}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
      "Z",
    ].join(" ");
  };

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotation}deg)`,
        transition: spinning ? "transform 4s cubic-bezier(0.33, 1, 0.68, 1)" : "none",
      }}
    >
      <svg width={size} height={size}>
        {segments.map((seg, i) => {
          const startAngle = i * anglePerSegment;
          const endAngle = startAngle + anglePerSegment;

          return (
            <g key={seg.id}>
              <path
                d={createPath(startAngle, endAngle)}
                fill={getColor(i)}
                stroke="#fff"
              />
              <text
                x={center}
                y={center - radius + 30}
                fill="#000"
                fontSize="12"
                textAnchor="middle"
                transform={`rotate(${startAngle + anglePerSegment / 2} ${center} ${center})`}
              >
                {seg.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
