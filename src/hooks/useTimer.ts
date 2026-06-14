import { useState, useEffect, useCallback } from "react";
import type { TrainInfo, ArrivalInfo, DailyStats, DestinationRank } from "../types";
import {
  generateTrains,
  generateArrivals,
  generateStats,
  generateDestinationRanks,
  initialTrains,
  initialArrivals,
  initialStats,
  initialRanks,
} from "../data/mockData";

export function useTimer(intervalMs: number = 5000) {
  const [trains, setTrains] = useState<TrainInfo[]>(initialTrains);
  const [arrivals, setArrivals] = useState<ArrivalInfo[]>(initialArrivals);
  const [stats, setStats] = useState<DailyStats>(initialStats);
  const [ranks, setRanks] = useState<DestinationRank[]>(initialRanks);

  const refresh = useCallback(() => {
    setTrains(generateTrains(18));
    setArrivals(generateArrivals(12));
    setStats(generateStats());
    setRanks(generateDestinationRanks());
  }, []);

  useEffect(() => {
    const timer = setInterval(refresh, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs, refresh]);

  return { trains, arrivals, stats, ranks, refresh };
}
