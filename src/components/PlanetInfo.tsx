import { PlanetData, SUN_DATA } from "../data/planets";

interface PlanetInfoProps {
  planet: PlanetData | null;
  onClose: () => void;
}

export default function PlanetInfo({ planet, onClose }: PlanetInfoProps) {
  if (!planet) return null;

  const formatNumber = (n: number) => n.toLocaleString("ru-RU");

  return (
    <div className="planet-info-card glass-panel p-6 w-80 max-w-[90vw]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full shadow-lg"
            style={{
              background: `radial-gradient(circle at 35% 35%, ${planet.gradient[0]}, ${planet.gradient[1]})`,
              boxShadow: `0 0 15px ${planet.color}44`,
            }}
          />
          <div>
            <h2 className="text-xl font-bold text-white">{planet.nameRu}</h2>
            <p className="text-xs text-gray-400">{planet.name}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
        >
          ✕
        </button>
      </div>

      <p className="text-sm text-gray-300 mb-4 leading-relaxed">{planet.description}</p>

      <div className="space-y-3">
        <InfoRow
          icon="📏"
          label="Радиус"
          value={`${formatNumber(planet.radius)} км`}
        />
        <InfoRow
          icon="☀️"
          label="Расстояние от Солнца"
          value={`${formatNumber(planet.distanceFromSun)} млн км`}
        />
        <InfoRow
          icon="🔄"
          label="Орбитальный период"
          value={formatOrbitalPeriod(planet.orbitalPeriod)}
        />
        <InfoRow icon="🌡️" label="Температура" value={planet.temperature} />
        <InfoRow icon="🌙" label="Спутники" value={String(planet.moons)} />
        <InfoRow icon="🪐" label="Тип" value={planet.type} />
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 py-1.5 border-b border-white/5 last:border-0">
      <span className="text-lg">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm text-gray-200 font-medium truncate">{value}</p>
      </div>
    </div>
  );
}

function formatOrbitalPeriod(days: number): string {
  if (days < 365) {
    return `${days} дней`;
  }
  const years = Math.floor(days / 365);
  const remainDays = days % 365;
  if (remainDays === 0) {
    return `${years} ${years === 1 ? "год" : years < 5 ? "года" : "лет"}`;
  }
  return `${years} ${years === 1 ? "год" : years < 5 ? "года" : "лет"} ${remainDays} дн.`;
}

export function SunInfo({ onClose }: { onClose: () => void }) {
  const formatNum = (n: number) => n.toLocaleString("ru-RU");
  
  return (
    <div className="planet-info-card glass-panel p-6 w-80 max-w-[90vw]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full"
            style={{
              background: `radial-gradient(circle at 35% 35%, ${SUN_DATA.gradient[0]}, ${SUN_DATA.gradient[1]})`,
              boxShadow: `0 0 20px ${SUN_DATA.color}66`,
            }}
          />
          <div>
            <h2 className="text-xl font-bold text-white">{SUN_DATA.name}</h2>
            <p className="text-xs text-gray-400">{SUN_DATA.nameEn}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
        >
          ✕
        </button>
      </div>

      <p className="text-sm text-gray-300 mb-4 leading-relaxed">{SUN_DATA.description}</p>

      <div className="space-y-3">
        <InfoRow
          icon="📏"
          label="Радиус"
          value={`${formatNum(SUN_DATA.radius)} км`}
        />
        <InfoRow icon="🌡️" label="Температура" value={SUN_DATA.temperature} />
        <InfoRow icon="⭐" label="Тип" value={SUN_DATA.type} />
      </div>
    </div>
  );
}
