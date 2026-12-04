import { useState, useCallback, useEffect } from "react";
import SolarSystemCanvas from "./components/SolarSystemCanvas";
import PlanetInfo from "./components/PlanetInfo";
import Controls from "./components/Controls";
import SpaceMap from "./components/SpaceMap";
import GalaxyExplorer from "./components/GalaxyExplorer";
import Astrolabe from "./components/Astrolabe";
import QuestPanel from "./components/QuestPanel";
import EventsPanel from "./components/EventsPanel";
import { PLANETS, PlanetData } from "./data/planets";

export default function App() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [hoveredPlanet, setHoveredPlanet] = useState<PlanetData | null>(null);
  const [useRealPositions, setUseRealPositions] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showSpaceMap, setShowSpaceMap] = useState(false);
  const [showGalaxy, setShowGalaxy] = useState(false);
  const [showEvents, setShowEvents] = useState(false);
  const [showAstrolabe, setShowAstrolabe] = useState(false);
  const [showQuest, setShowQuest] = useState(false);
  const [clockTime, setClockTime] = useState(new Date());

  // Update clock every second
  useEffect(() => {
    const interval = setInterval(() => {
      setClockTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const handleSpeedChange = useCallback((newSpeed: number) => {
    setSpeed(newSpeed);
  }, []);

  const handleSelectPlanet = useCallback((planet: PlanetData | null) => {
    setSelectedPlanet(planet);
  }, []);

  const handleHoverPlanet = useCallback((planet: PlanetData | null) => {
    setHoveredPlanet(planet);
  }, []);

  const handleToggleRealPositions = useCallback(() => {
    setUseRealPositions((prev) => !prev);
  }, []);

  const formatClock = (date: Date) => {
    return date.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ru-RU", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (showQuest) {
    return <QuestPanel onClose={() => setShowQuest(false)} />;
  }

  if (showAstrolabe) {
    return <Astrolabe onClose={() => setShowAstrolabe(false)} />;
  }

  if (showEvents) {
    return <EventsPanel onClose={() => setShowEvents(false)} />;
  }

  if (showGalaxy) {
    return <GalaxyExplorer onClose={() => setShowGalaxy(false)} />;
  }

  if (showSpaceMap) {
    return <SpaceMap onClose={() => setShowSpaceMap(false)} />;
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0a0a1a]">
      {/* Canvas */}
      <SolarSystemCanvas
        isPlaying={isPlaying}
        speed={speed}
        selectedPlanet={selectedPlanet}
        onSelectPlanet={handleSelectPlanet}
        hoveredPlanet={hoveredPlanet}
        onHoverPlanet={handleHoverPlanet}
        useRealPositions={useRealPositions}
        currentDate={currentDate}
      />

      {/* Clock - Top Left */}
      <div className="absolute top-4 left-4 z-10 glass-panel px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🕐</div>
          <div>
            <p className="text-lg font-mono font-bold text-white tracking-wider">
              {formatClock(clockTime)}
            </p>
            <p className="text-xs text-gray-400">{formatDate(clockTime)}</p>
          </div>
        </div>
        {useRealPositions && (
          <p className="text-[10px] text-indigo-300 mt-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            Реальные позиции планет
          </p>
        )}
      </div>

      {/* Header */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
        <h1 className="text-2xl md:text-3xl font-bold text-white/90 tracking-wide text-center">
          ☀️ Солнечная система
        </h1>
        <p className="text-center text-xs text-gray-400 mt-1">
          Нажмите на планету для получения информации
        </p>
      </div>

      {/* Space Map Button - Top Right */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={() => setShowGalaxy(true)}
          className="glass-panel px-4 py-3 flex items-center gap-2 hover:bg-white/10 transition-all group cursor-pointer border-cyan-400/30"
        >
          <span className="text-xl group-hover:animate-pulse">🚀</span>
          <div className="text-left">
            <p className="text-sm font-medium text-white">Корабль по галактике</p>
            <p className="text-[10px] text-cyan-300/80">Летай и открывай планеты</p>
          </div>
        </button>

        <button
          onClick={() => setShowSpaceMap(true)}
          className="glass-panel px-4 py-3 flex items-center gap-2 hover:bg-white/10 transition-all group cursor-pointer"
        >
          <span className="text-xl group-hover:animate-pulse">🔭</span>
          <div className="text-left">
            <p className="text-sm font-medium text-white">Карта космоса</p>
            <p className="text-[10px] text-gray-400">Созвездия и звёзды</p>
          </div>
        </button>

        <button
          onClick={() => setShowEvents(true)}
          className="glass-panel px-4 py-3 flex items-center gap-2 hover:bg-white/10 transition-all group cursor-pointer border-amber-400/30"
        >
          <span className="text-xl group-hover:animate-pulse">☄️</span>
          <div className="text-left">
            <p className="text-sm font-medium text-white">События и кометы</p>
            <p className="text-[10px] text-amber-300/80">Метеоры, затмения, кометы</p>
          </div>
        </button>

        <button
          onClick={() => setShowAstrolabe(true)}
          className="glass-panel px-4 py-3 flex items-center gap-2 hover:bg-white/10 transition-all group cursor-pointer border-yellow-400/25"
        >
          <span className="text-xl group-hover:animate-pulse">🕰️</span>
          <div className="text-left">
            <p className="text-sm font-medium text-white">Астролябия</p>
            <p className="text-[10px] text-yellow-300/80">День и ночь на небе</p>
          </div>
        </button>

        <button
          onClick={() => setShowQuest(true)}
          className="glass-panel px-4 py-3 flex items-center gap-2 hover:bg-white/10 transition-all group cursor-pointer border-emerald-400/25"
        >
          <span className="text-xl group-hover:animate-pulse">🎮</span>
          <div className="text-left">
            <p className="text-sm font-medium text-white">Космический квест</p>
            <p className="text-[10px] text-emerald-300/80">Факты и вопросы</p>
          </div>
        </button>

        {/* Real positions toggle */}
        <button
          onClick={handleToggleRealPositions}
          className={`glass-panel px-4 py-2 flex items-center gap-2 transition-all cursor-pointer ${
            useRealPositions ? "border-indigo-400/50" : ""
          }`}
        >
          <span className="text-lg">🌍</span>
          <div className="text-left">
            <p className="text-xs font-medium text-white">
              {useRealPositions ? "Реальные позиции" : "Анимация"}
            </p>
          </div>
          <div className={`relative w-9 h-5 rounded-full transition-colors ${useRealPositions ? "bg-indigo-500" : "bg-gray-600"}`}>
            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow ${useRealPositions ? "left-[18px]" : "left-0.5"}`} />
          </div>
        </button>
      </div>

      {/* Planet list sidebar */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex flex-col gap-2">
        {PLANETS.map((planet) => (
          <button
            key={planet.name}
            onClick={() => handleSelectPlanet(selectedPlanet === planet ? null : planet)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
              selectedPlanet === planet
                ? "bg-white/15 border border-white/20"
                : "bg-white/5 border border-transparent hover:bg-white/10 hover:border-white/10"
            }`}
            title={planet.nameRu}
          >
            <div
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{
                background: `radial-gradient(circle at 35% 35%, ${planet.gradient[0]}, ${planet.gradient[1]})`,
              }}
            />
            <span className="text-xs text-gray-300 whitespace-nowrap">{planet.nameRu}</span>
          </button>
        ))}
      </div>

      {/* Planet Info Panel */}
      {selectedPlanet && (
        <div className="absolute top-20 right-4 z-20">
          <PlanetInfo planet={selectedPlanet} onClose={() => setSelectedPlanet(null)} />
        </div>
      )}

      {/* Hovered planet tooltip (when no planet is selected) */}
      {hoveredPlanet && !selectedPlanet && (
        <div className="absolute top-36 right-4 z-20">
          <div className="planet-info-card px-4 py-3">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full"
                style={{
                  background: `radial-gradient(circle at 35% 35%, ${hoveredPlanet.gradient[0]}, ${hoveredPlanet.gradient[1]})`,
                }}
              />
              <div>
                <p className="text-sm font-medium text-white">{hoveredPlanet.nameRu}</p>
                <p className="text-xs text-gray-400">Нажмите для подробностей</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <Controls
          isPlaying={isPlaying}
          onTogglePlay={handleTogglePlay}
          speed={speed}
          onSpeedChange={handleSpeedChange}
        />
      </div>

      {/* Mobile planet list */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 md:hidden">
        <div className="glass-panel px-3 py-2 flex items-center gap-1 overflow-x-auto max-w-[90vw]">
          {PLANETS.map((planet) => (
            <button
              key={planet.name}
              onClick={() => handleSelectPlanet(selectedPlanet === planet ? null : planet)}
              className={`flex-shrink-0 flex flex-col items-center gap-1 px-2 py-1 rounded-lg transition-all ${
                selectedPlanet === planet ? "bg-white/15" : "hover:bg-white/10"
              }`}
              title={planet.nameRu}
            >
              <div
                className="w-4 h-4 rounded-full"
                style={{
                  background: `radial-gradient(circle at 35% 35%, ${planet.gradient[0]}, ${planet.gradient[1]})`,
                }}
              />
              <span className="text-[10px] text-gray-400">{planet.nameRu}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

