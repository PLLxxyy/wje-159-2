import { useState } from "react";
import { useTimer } from "./hooks/useTimer";
import TrainList from "./components/TrainList";
import ArrivalList from "./components/ArrivalList";
import Station3D from "./components/Station3D";
import StatsPanel from "./components/StatsPanel";
import NoticeBar from "./components/NoticeBar";

export default function App() {
  const { trains, arrivals, stats, ranks } = useTimer(6000);
  const [selectedTrainId, setSelectedTrainId] = useState<string | null>(null);
  const [selectedArrivalId, setSelectedArrivalId] = useState<string | null>(null);

  const selectedTrain = trains.find((t) => t.id === selectedTrainId) ?? null;
  const selectedArrival = arrivals.find((a) => a.id === selectedArrivalId) ?? null;
  const selectedPlatform = selectedTrain?.platform ?? selectedArrival?.platform ?? null;

  return (
    <div className="dashboard">
      <div className="panel-left">
        <div className="panel-left-top">
          <div className="panel-header">
            <span className="panel-header-icon" />
            发车信息
          </div>
          <TrainList
            trains={trains}
            selectedId={selectedTrainId}
            onSelect={setSelectedTrainId}
          />
        </div>
        <div className="panel-left-bottom">
          <div className="panel-header panel-header-arrival">
            <span className="panel-header-icon arrival-icon" />
            到站信息
          </div>
          <ArrivalList
            arrivals={arrivals}
            selectedId={selectedArrivalId}
            onSelect={setSelectedArrivalId}
          />
        </div>
      </div>

      <div className="panel-center">
        <div className="center-title">高铁站台运行总览</div>
        <div className="center-subtitle">REAL-TIME PLATFORM OVERVIEW</div>
        <Station3D trains={trains} arrivals={arrivals} selectedPlatform={selectedPlatform} />
        {(selectedTrain || selectedArrival) && (
          <div className="selected-train-info">
            {selectedTrain
              ? `${selectedTrain.trainNo} / ${selectedTrain.destination} / ${selectedTrain.departureTime} / ${selectedTrain.platform} 站台`
              : `${selectedArrival!.trainNo} / 来自${selectedArrival!.from} / ${selectedArrival!.arrivalTime}到站 / ${selectedArrival!.platform} 站台`}
          </div>
        )}
      </div>

      <div className="panel-right">
        <StatsPanel stats={stats} ranks={ranks} />
      </div>

      <NoticeBar />
    </div>
  );
}
