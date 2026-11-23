import { useState, useCallback } from "react";
import SolarSystemCanvas from "./components/SolarSystemCanvas";
import PlanetInfo from "./components/PlanetInfo";
import Controls from "./components/Controls";
import { PLANETS, PlanetData } from "./data/planets";

export default function App() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [hoveredPlanet, setHoveredPlanet] = useState<PlanetData | null>(null);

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
      />

      {/* Header */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
        <h1 className="text-2xl md:text-3xl font-bold text-white/90 tracking-wide text-center">
          ☀️ Солнечная система
        </h1>
        <p className="text-center text-xs text-gray-400 mt-1">
          Нажмите на планету для получения информации
        </p>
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
        <div className="absolute top-20 right-4 z-20">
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
