import { useState, useRef, useEffect, useCallback } from "react";
import { BRIGHT_STARS, CONSTELLATIONS, DEEP_SPACE_OBJECTS, EXOPLANET_FACTS, Star } from "../data/spaceMap";

type ViewMode = "constellations" | "exoplanets" | "deepSpace";

interface TooltipInfo {
  x: number;
  y: number;
  content: React.ReactNode;
}

export default function SpaceMap({ onClose }: { onClose: () => void }) {
  const [viewMode, setViewMode] = useState<ViewMode>("constellations");
  const [selectedStar, setSelectedStar] = useState<Star | null>(null);
  const [tooltip, setTooltip] = useState<TooltipInfo | null>(null);
  const [hoveredConstellation, setHoveredConstellation] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [stars, setStars] = useState<{ x: number; y: number; size: number; opacity: number }[]>([]);

  useEffect(() => {
    const bgStars = [];
    for (let i = 0; i < 500; i++) {
      bgStars.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    setStars(bgStars);
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom((z) => Math.max(0.5, Math.min(3, z + delta)));
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  }, [pan]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const getStarSize = (magnitude: number): number => {
    if (magnitude < 0) return 6;
    if (magnitude < 1) return 5;
    if (magnitude < 2) return 4;
    if (magnitude < 3) return 3;
    return 2;
  };

  const getStarColor = (star: Star): string => {
    if (star.name === "Betelgeuse" || star.name === "Antares" || star.name === "Aldebaran") return "#ff6644";
    if (star.name === "Rigel" || star.name === "Spica" || star.name === "Deneb") return "#aaccff";
    if (star.name === "Vega" || star.name === "Sirius" || star.name === "Fomalhaut") return "#ddeeff";
    if (star.name === "Arcturus" || star.name === "Capella" || star.name === "Pollux") return "#ffcc66";
    if (star.hasExoplanet) return "#88ff88";
    return "#ffffff";
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050510] overflow-hidden">
      {/* Background stars */}
      <div className="absolute inset-0" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}>
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Main content area */}
      <div
        ref={containerRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          className="absolute inset-0 transition-transform duration-100"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
        >
          {/* Constellations */}
          {viewMode === "constellations" && CONSTELLATIONS.map((constellation) => {
            const isHovered = hoveredConstellation === constellation.name;
            return (
              <div key={constellation.name}>
                {/* Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {constellation.lines.map(([from, to], i) => (
                    <line
                      key={i}
                      x1={`${constellation.stars[from][0]}%`}
                      y1={`${constellation.stars[from][1]}%`}
                      x2={`${constellation.stars[to][0]}%`}
                      y2={`${constellation.stars[to][1]}%`}
                      stroke={isHovered ? "rgba(100, 180, 255, 0.6)" : "rgba(100, 180, 255, 0.2)"}
                      strokeWidth={isHovered ? "2" : "1"}
                    />
                  ))}
                </svg>
                {/* Stars */}
                {constellation.stars.map(([x, y], i) => (
                  <div
                    key={i}
                    className="absolute w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-blue-200 shadow-lg shadow-blue-400/50 cursor-pointer hover:scale-150 transition-transform"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    onMouseEnter={() => setHoveredConstellation(constellation.name)}
                    onMouseLeave={() => setHoveredConstellation(null)}
                  />
                ))}
                {/* Label */}
                <div
                  className="absolute pointer-events-none"
                  style={{
                    left: `${constellation.stars[0][0]}%`,
                    top: `${constellation.stars[0][1] - 8}%`,
                    transform: "translateX(-50%)",
                  }}
                >
                  <div className={`text-center transition-opacity ${isHovered ? "opacity-100" : "opacity-60"}`}>
                    <span className="text-2xl">{constellation.icon}</span>
                    <p className="text-xs text-blue-200 font-medium whitespace-nowrap mt-1">{constellation.nameRu}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Bright stars */}
          {viewMode !== "deepSpace" && BRIGHT_STARS.map((star) => {
            const size = getStarSize(star.magnitude);
            const color = getStarColor(star);
            const isSelected = selectedStar?.name === star.name;
            return (
              <div
                key={star.name}
                className="absolute cursor-pointer group"
                style={{ left: `${star.x}%`, top: `${star.y}%`, transform: "translate(-50%, -50%)" }}
                onClick={(e) => { e.stopPropagation(); setSelectedStar(star); }}
                onMouseEnter={(e) => {
                  const rect = (e.target as HTMLElement).getBoundingClientRect();
                  setTooltip({
                    x: rect.left + rect.width / 2,
                    y: rect.top,
                    content: (
                      <div className="text-center">
                        <p className="font-bold text-white">{star.nameRu}</p>
                        <p className="text-xs text-gray-400">{star.name}</p>
                        {star.hasExoplanet && <p className="text-xs text-green-400 mt-1">🪐 Есть экзопланеты!</p>}
                      </div>
                    ),
                  });
                }}
                onMouseLeave={() => setTooltip(null)}
              >
                <div
                  className="rounded-full transition-all duration-200 group-hover:scale-150"
                  style={{
                    width: size * 2,
                    height: size * 2,
                    backgroundColor: color,
                    boxShadow: `0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color}44`,
                  }}
                />
                {star.hasExoplanet && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                )}
                {(isSelected || star.magnitude < 1) && (
                  <p className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-[10px] text-gray-400 whitespace-nowrap">
                    {star.nameRu}
                  </p>
                )}
              </div>
            );
          })}

          {/* Deep space objects */}
          {viewMode === "deepSpace" && DEEP_SPACE_OBJECTS.map((obj) => (
            <div
              key={obj.name}
              className="absolute cursor-pointer group"
              style={{ left: `${obj.x}%`, top: `${obj.y}%`, transform: "translate(-50%, -50%)" }}
              onMouseEnter={(e) => {
                const rect = (e.target as HTMLElement).getBoundingClientRect();
                setTooltip({
                  x: rect.left + rect.width / 2,
                  y: rect.top,
                  content: (
                    <div className="text-center max-w-48">
                      <p className="text-lg">{obj.icon}</p>
                      <p className="font-bold text-white">{obj.name}</p>
                      <p className="text-xs text-gray-400">{obj.nameEn}</p>
                      <p className="text-xs text-blue-300 mt-1">{obj.info}</p>
                    </div>
                  ),
                });
              }}
              onMouseLeave={() => setTooltip(null)}
            >
              <div className="text-2xl animate-pulse">{obj.icon}</div>
              <p className="text-[10px] text-gray-400 text-center whitespace-nowrap mt-1">{obj.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-[100] pointer-events-none glass-panel px-3 py-2"
          style={{
            left: tooltip.x,
            top: tooltip.y - 10,
            transform: "translate(-50%, -100%)",
          }}
        >
          {tooltip.content}
        </div>
      )}

      {/* Header */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 text-center">
        <h2 className="text-2xl font-bold text-white">🔭 Карта космоса</h2>
        <p className="text-xs text-gray-400 mt-1">Прокрутка для масштаба • Перетаскивание для навигации</p>
      </div>

      {/* View mode tabs */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        <button
          onClick={() => setViewMode("constellations")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            viewMode === "constellations"
              ? "bg-indigo-600/40 text-indigo-200 border border-indigo-400/50"
              : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10"
          }`}
        >
          ⭐ Созвездия
        </button>
        <button
          onClick={() => setViewMode("exoplanets")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            viewMode === "exoplanets"
              ? "bg-green-600/40 text-green-200 border border-green-400/50"
              : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10"
          }`}
        >
          🪐 Экзопланеты
        </button>
        <button
          onClick={() => setViewMode("deepSpace")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            viewMode === "deepSpace"
              ? "bg-purple-600/40 text-purple-200 border border-purple-400/50"
              : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10"
          }`}
        >
          🌌 Глубокий космос
        </button>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-30 control-btn"
      >
        ✕
      </button>

      {/* Zoom controls */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2">
        <button onClick={() => setZoom(z => Math.min(3, z + 0.3))} className="control-btn">+</button>
        <button onClick={() => setZoom(z => Math.max(0.5, z - 0.3))} className="control-btn">−</button>
        <button onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} className="control-btn text-xs">⟲</button>
      </div>

      {/* Info panel for selected star */}
      {selectedStar && (
        <div className="absolute bottom-20 left-4 z-30 glass-panel p-4 max-w-sm animate-[slideIn_0.3s_ease-out]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{
                  backgroundColor: getStarColor(selectedStar),
                  boxShadow: `0 0 8px ${getStarColor(selectedStar)}`,
                }}
              />
              <h3 className="text-lg font-bold text-white">{selectedStar.nameRu}</h3>
            </div>
            <button onClick={() => setSelectedStar(null)} className="text-gray-400 hover:text-white">✕</button>
          </div>
          <p className="text-xs text-gray-500 mb-2">{selectedStar.name} {selectedStar.constellation && `• ${selectedStar.constellation}`}</p>
          <p className="text-sm text-gray-300">{selectedStar.info}</p>
          {selectedStar.hasExoplanet && selectedStar.exoplanetInfo && (
            <div className="mt-3 p-2 bg-green-900/20 border border-green-700/30 rounded-lg">
              <p className="text-xs text-green-400 font-medium">🪐 Экзопланеты:</p>
              <p className="text-xs text-green-300 mt-1">{selectedStar.exoplanetInfo}</p>
            </div>
          )}
        </div>
      )}

      {/* Exoplanet facts carousel */}
      {viewMode === "exoplanets" && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 w-full max-w-4xl px-4">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {EXOPLANET_FACTS.map((planet) => (
              <div key={planet.name} className="glass-panel p-3 min-w-[200px] flex-shrink-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{planet.emoji}</span>
                  <div>
                    <p className="text-sm font-bold text-white">{planet.name}</p>
                    <p className="text-[10px] text-gray-500">⭐ {planet.star}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400">{planet.distance}</p>
                <p className="text-xs text-indigo-300 mt-1">{planet.type}</p>
                <p className="text-xs text-gray-300 mt-2">{planet.fun}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Constellation info */}
      {viewMode === "constellations" && hoveredConstellation && (
        <div className="absolute bottom-4 left-4 z-30 glass-panel p-4 max-w-xs">
          {(() => {
            const c = CONSTELLATIONS.find(c => c.name === hoveredConstellation);
            if (!c) return null;
            return (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{c.icon}</span>
                  <h3 className="text-lg font-bold text-white">{c.nameRu}</h3>
                </div>
                <p className="text-sm text-gray-300">{c.description}</p>
                <p className="text-xs text-yellow-300 mt-2">💡 {c.funFact}</p>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}
