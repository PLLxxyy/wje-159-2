import { useEffect, useRef, useState } from "react";
import type { ArrivalInfo } from "../types";

interface Props {
  arrivals: ArrivalInfo[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const statusLabel: Record<ArrivalInfo["status"], string> = {
  approaching: "接近中",
  arriving: "进站中",
  arrived: "已到站",
};

const statusClass: Record<ArrivalInfo["status"], string> = {
  approaching: "status-approaching",
  arriving: "status-arriving",
  arrived: "status-arrived",
};

export default function ArrivalList({ arrivals, selectedId, onSelect }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const itemHeight = 54;

  useEffect(() => {
    const timer = setInterval(() => {
      setOffset((prev) => {
        const maxOffset = arrivals.length * itemHeight;
        return prev >= maxOffset ? 0 : prev + 1;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [arrivals.length]);

  const doubled = [...arrivals, ...arrivals];

  return (
    <div className="train-list-wrapper" ref={wrapperRef}>
      <div
        className="train-list"
        style={{ transform: `translateY(-${offset}px)` }}
      >
        {doubled.map((arrival, idx) => (
          <div
            key={`${arrival.id}-${idx}`}
            className={`train-item ${arrival.id === selectedId ? "active" : ""}`}
            onClick={() => onSelect(arrival.id)}
          >
            <div>
              <div className="train-no">{arrival.trainNo}</div>
              <div style={{ marginTop: 4 }}>
                <span className={`train-status ${statusClass[arrival.status]}`}>
                  {statusLabel[arrival.status]}
                </span>
              </div>
            </div>
            <div className="train-dest">{arrival.from}</div>
            <div className="train-time">{arrival.arrivalTime}</div>
            <div className="train-gate">{arrival.platform} 站台</div>
          </div>
        ))}
      </div>
    </div>
  );
}
