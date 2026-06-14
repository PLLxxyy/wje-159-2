export interface TrainInfo {
  id: string;
  trainNo: string;
  destination: string;
  departureTime: string;
  gate: string;
  platform: number;
  status: "waiting" | "checking" | "departed";
}

export interface ArrivalInfo {
  id: string;
  trainNo: string;
  from: string;
  arrivalTime: string;
  platform: number;
  status: "approaching" | "arriving" | "arrived";
}

export interface DailyStats {
  totalDepartures: number;
  totalArrivals: number;
  onTimeRate: number;
  currentPassengers: number;
}

export interface DestinationRank {
  name: string;
  count: number;
}

export interface NoticeItem {
  id: number;
  text: string;
  type: "info" | "check" | "warning";
}
