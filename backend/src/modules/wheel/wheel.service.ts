import { getRandomInt } from "../../common/utils/random";
import { WheelSegment, SpinResult } from "./wheel.types";

const segments: WheelSegment[] = [
  { id: 1, label: "10$", prize: 10 },
  { id: 2, label: "Try Again", prize: 0 },
  { id: 3, label: "50$", prize: 50 },
  { id: 4, label: "100$", prize: 100 },
];

export const spinWheel = async (): Promise<SpinResult> => {
  const index = getRandomInt(0, segments.length - 1);
  const segment = segments[index];

  return {
    index,
    value: segment.label,
    prize: segment.prize,
  };
};

export const getSegments = async (): Promise<WheelSegment[]> => {
  return segments;
};