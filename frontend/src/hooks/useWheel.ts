import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { WheelSegment, fetchSegments, spinWheel as apiSpinWheel } from "@/lib/api";

export function useWheel() {
  const [segments, setSegments] = useState<WheelSegment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [balance, setBalance] = useState<number>(0);
  const spinTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    fetchSegments()
      .then((data) => {
        setSegments(data.segments);
        setBalance(data.balance);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const spin = async () => {
    if (spinning || segments.length === 0 || balance < 100) return;

    console.log('Spin started, current spinning:', spinning);
    
    if (spinTimerRef.current) {
      clearTimeout(spinTimerRef.current);
    }

    setSpinning(true);
    setResult(null);
    setError(null);

    const balanceAfterSpin = balance - 100;
    setBalance(balanceAfterSpin);

    try {
      const { index, value, prize, balance: finalBalance } = await apiSpinWheel();
      
      console.log('Backend returned:', { index, value, prize, finalBalance });
      
      const segmentAngle = 360 / segments.length;
      const extraSpins = 360 * 5;
      const targetAngle = -(index * segmentAngle + segmentAngle / 2);
      const newRotation = rotation + extraSpins + (targetAngle - (rotation % 360));

      console.log('Rotating to:', newRotation);
      setRotation(newRotation);

      spinTimerRef.current = setTimeout(() => {
        console.log('Animation complete, adding prize:', prize);
        setBalance(finalBalance);
        setResult(prize > 0 ? `You won $${prize}!` : value);
        setSpinning(false);
        console.log('Spinning set to false');
        spinTimerRef.current = null;
      }, 4000);

    } catch (error) {
      console.error('Spin error:', error);
      setBalance(balance);
      
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.error || error.message;
        setError(message);
      } else if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Spin failed. Try again.");
      }
      
      setSpinning(false);
    }
  };

  return {
    segments,
    loading,
    error,
    rotation,
    spinning,
    result,
    balance,
    spin,
  };
}
