import { useRef, useEffect, useCallback, useState } from "react";
import { PLANETS, PlanetData } from "../data/planets";
import { calculatePlanetPositions, PlanetRealPosition } from "../utils/planetPositions";

interface SolarSystemCanvasProps {
  isPlaying: boolean;
  speed: number;
  selectedPlanet: PlanetData | null;
  onSelectPlanet: (planet: PlanetData | null) => void;
  hoveredPlanet: PlanetData | null;
  onHoverPlanet: (planet: PlanetData | null) => void;
  useRealPositions: boolean;
  currentDate: Date;
}

export default function SolarSystemCanvas({
  isPlaying,
  speed,
  selectedPlanet,
  onSelectPlanet,
  hoveredPlanet,
  onHoverPlanet,
  useRealPositions,
  currentDate,
}: SolarSystemCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const simDateRef = useRef<Date>(new Date(currentDate));
  const starsRef = useRef<{ x: number; y: number; size: number; opacity: number }[]>([]);
  const sizeRef = useRef({ width: 0, height: 0 });
  const realPositionsRef = useRef<PlanetRealPosition[]>([]);

  const generateStars = useCallback((width: number, height: number) => {
    const stars = [];
    for (let i = 0; i < 400; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.3,
        opacity: Math.random() * 0.7 + 0.3,
      });
    }
    starsRef.current = stars;
  }, []);

  const getPlanetDisplayPosition = useCallback(
    (planet: PlanetData, index: number, centerX: number, centerY: number) => {
      if (useRealPositions && realPositionsRef.current.length > 0) {
        const pos = realPositionsRef.current[index];
        if (pos) {
          const angle = pos.angle;
          const x = centerX + planet.displayDistance * Math.cos(angle);
          const y = centerY + planet.displayDistance * 0.4 * Math.sin(angle);
          return { x, y, angle };
        }
      }
      // Fallback: animated positions
      const angularSpeed = (2 * Math.PI) / (planet.orbitalPeriod * 0.5);
      const angle = timeRef.current * angularSpeed;
      const x = centerX + planet.displayDistance * Math.cos(angle);
      const y = centerY + planet.displayDistance * 0.4 * Math.sin(angle);
      return { x, y, angle };
    },
    [useRealPositions]
  );

  const drawPlanet = (
    ctx: CanvasRenderingContext2D,
    planet: PlanetData,
    x: number,
    y: number,
    isSelected: boolean,
    isHovered: boolean
  ) => {
    const radius = planet.displayRadius;

    // Glow effect for selected/hovered
    if (isSelected || isHovered) {
      const glow = ctx.createRadialGradient(x, y, radius, x, y, radius * 3);
      glow.addColorStop(0, `${planet.color}44`);
      glow.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(x, y, radius * 3, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();
    }

    // Saturn's rings
    if (planet.name === "Saturn") {
      ctx.beginPath();
      ctx.ellipse(x, y, radius * 2.2, radius * 0.5, -0.3, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(232, 208, 136, 0.5)";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x, y, radius * 1.8, radius * 0.4, -0.3, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(200, 180, 120, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Planet body
    const gradient = ctx.createRadialGradient(
      x - radius * 0.3, y - radius * 0.3, 0, x, y, radius
    );
    gradient.addColorStop(0, planet.gradient[0]);
    gradient.addColorStop(1, planet.gradient[1]);

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Earth detail
    if (planet.name === "Earth") {
      ctx.beginPath();
      ctx.arc(x + radius * 0.2, y - radius * 0.1, radius * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(50, 180, 50, 0.3)";
      ctx.fill();
    }

    // Jupiter bands
    if (planet.name === "Jupiter") {
      for (let i = -2; i <= 2; i++) {
        const bandY = y + i * radius * 0.3;
        ctx.beginPath();
        ctx.moveTo(x - radius * 0.8, bandY);
        ctx.lineTo(x + radius * 0.8, bandY);
        ctx.strokeStyle = `rgba(160, 100, 50, ${0.15 + Math.abs(i) * 0.05})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.ellipse(x + radius * 0.3, y + radius * 0.2, radius * 0.25, radius * 0.15, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(200, 80, 50, 0.4)";
      ctx.fill();
    }

    // Selection ring
    if (isSelected) {
      ctx.beginPath();
      ctx.arc(x, y, radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(165, 180, 252, 0.8)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Planet label
    if (isHovered || isSelected) {
      ctx.font = "bold 12px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
      ctx.textAlign = "center";
      ctx.fillText(planet.nameRu, x, y - radius - 12);
    }
  };

  const draw = useCallback(
    (timestamp: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width, height } = sizeRef.current;
      const centerX = width / 2;
      const centerY = height / 2;

      // Update time and simulation date
      if (isPlaying) {
        const delta = timestamp - lastTimeRef.current;
        timeRef.current += delta * speed * 0.001;
        // Advance simulation date
        const msPerDay = 86400000;
        const daysToAdd = (delta * speed * 0.001) / (0.5) * (365 / (2 * Math.PI)) * 0.01;
        simDateRef.current = new Date(simDateRef.current.getTime() + daysToAdd * msPerDay);
      }
      lastTimeRef.current = timestamp;

      // Calculate real positions if needed
      if (useRealPositions) {
        realPositionsRef.current = calculatePlanetPositions(simDateRef.current);
      }

      const time = timeRef.current;

      // Clear
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#0a0a1a";
      ctx.fillRect(0, 0, width, height);

      // Nebula background
      const nebula1 = ctx.createRadialGradient(width * 0.2, height * 0.3, 0, width * 0.2, height * 0.3, width * 0.4);
      nebula1.addColorStop(0, "rgba(30, 10, 60, 0.3)");
      nebula1.addColorStop(1, "transparent");
      ctx.fillStyle = nebula1;
      ctx.fillRect(0, 0, width, height);

      const nebula2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 0, width * 0.8, height * 0.7, width * 0.3);
      nebula2.addColorStop(0, "rgba(10, 20, 60, 0.2)");
      nebula2.addColorStop(1, "transparent");
      ctx.fillStyle = nebula2;
      ctx.fillRect(0, 0, width, height);

      // Stars
      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(time * 1.5 + star.x * 0.01) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkle})`;
        ctx.fill();
      });

      // Orbit paths
      PLANETS.forEach((planet) => {
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, planet.displayDistance, planet.displayDistance * 0.4, 0, 0, Math.PI * 2);
        const isHighlighted = selectedPlanet === planet || hoveredPlanet === planet;
        ctx.strokeStyle = isHighlighted ? `${planet.color}44` : "rgba(255, 255, 255, 0.07)";
        ctx.lineWidth = isHighlighted ? 1.5 : 0.5;
        ctx.stroke();
      });

      // Sun glow
      const sunGlow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 60);
      sunGlow.addColorStop(0, "rgba(253, 184, 19, 0.3)");
      sunGlow.addColorStop(0.4, "rgba(253, 184, 19, 0.1)");
      sunGlow.addColorStop(1, "rgba(253, 184, 19, 0)");
      ctx.beginPath();
      ctx.arc(centerX, centerY, 60, 0, Math.PI * 2);
      ctx.fillStyle = sunGlow;
      ctx.fill();

      // Sun corona
      const corona = ctx.createRadialGradient(centerX, centerY, 18, centerX, centerY, 40);
      corona.addColorStop(0, "rgba(255, 200, 50, 0.2)");
      corona.addColorStop(1, "rgba(255, 150, 0, 0)");
      ctx.beginPath();
      ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
      ctx.fillStyle = corona;
      ctx.fill();

      // Sun
      const sunGradient = ctx.createRadialGradient(centerX - 4, centerY - 4, 0, centerX, centerY, 22);
      sunGradient.addColorStop(0, "#fff8e0");
      sunGradient.addColorStop(0.2, "#FDB813");
      sunGradient.addColorStop(0.6, "#FF8C00");
      sunGradient.addColorStop(1, "#cc4400");
      ctx.beginPath();
      ctx.arc(centerX, centerY, 22, 0, Math.PI * 2);
      ctx.fillStyle = sunGradient;
      ctx.fill();

      // Calculate planet positions
      const planetPositions = PLANETS.map((planet, index) => {
        const pos = getPlanetDisplayPosition(planet, index, centerX, centerY);
        return { planet, ...pos };
      });

      // Draw planets behind sun
      planetPositions
        .filter((p) => Math.sin(p.angle) < 0)
        .forEach(({ planet, x, y }) => {
          drawPlanet(ctx, planet, x, y, selectedPlanet === planet, hoveredPlanet === planet);
        });

      // Draw planets in front of sun
      planetPositions
        .filter((p) => Math.sin(p.angle) >= 0)
        .forEach(({ planet, x, y }) => {
          drawPlanet(ctx, planet, x, y, selectedPlanet === planet, hoveredPlanet === planet);
        });

      animationRef.current = requestAnimationFrame(draw);
    },
    [isPlaying, speed, selectedPlanet, hoveredPlanet, getPlanetDisplayPosition, useRealPositions]
  );

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      const { width, height } = sizeRef.current;
      const centerX = width / 2;
      const centerY = height / 2;

      for (let i = 0; i < PLANETS.length; i++) {
        const planet = PLANETS[i];
        const pos = getPlanetDisplayPosition(planet, i, centerX, centerY);

        const dist = Math.sqrt((clickX - pos.x) ** 2 + (clickY - pos.y) ** 2);
        const hitRadius = Math.max(planet.displayRadius + 10, 18);

        if (dist < hitRadius) {
          onSelectPlanet(selectedPlanet === planet ? null : planet);
          return;
        }
      }
      onSelectPlanet(null);
    },
    [onSelectPlanet, selectedPlanet, getPlanetDisplayPosition]
  );

  const handleCanvasMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const { width, height } = sizeRef.current;
      const centerX = width / 2;
      const centerY = height / 2;

      let foundPlanet: PlanetData | null = null;

      for (let i = 0; i < PLANETS.length; i++) {
        const planet = PLANETS[i];
        const pos = getPlanetDisplayPosition(planet, i, centerX, centerY);

        const dist = Math.sqrt((mouseX - pos.x) ** 2 + (mouseY - pos.y) ** 2);
        const hitRadius = Math.max(planet.displayRadius + 10, 18);

        if (dist < hitRadius) {
          foundPlanet = planet;
          break;
        }
      }

      onHoverPlanet(foundPlanet);
      canvas.style.cursor = foundPlanet ? "pointer" : "default";
    },
    [onHoverPlanet, getPlanetDisplayPosition]
  );

  // Update simDate when currentDate changes externally
  useEffect(() => {
    simDateRef.current = new Date(currentDate);
  }, [currentDate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      sizeRef.current = { width: w, height: h };
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      generateStars(w, h);
    };

    resize();
    window.addEventListener("resize", resize);
    lastTimeRef.current = performance.now();
    animationRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [draw, generateStars]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      onClick={handleCanvasClick}
      onMouseMove={handleCanvasMouseMove}
    />
  );
}
