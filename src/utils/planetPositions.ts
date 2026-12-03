// Real planet positions based on Keplerian orbital elements
// Reference: JPL Solar System Dynamics - J2000.0 epoch elements

interface OrbitalElements {
  a: number; // semi-major axis (AU)
  e: number; // eccentricity
  i: number; // inclination (degrees)
  L: number; // mean longitude (degrees) at J2000
  wBar: number; // longitude of perihelion (degrees)
  Omega: number; // longitude of ascending node (degrees)
  // Rates per century
  aRate: number;
  eRate: number;
  iRate: number;
  LRate: number;
  wBarRate: number;
  OmegaRate: number;
}

// J2000.0 orbital elements and their rates (per Julian century)
const ORBITAL_ELEMENTS: Record<string, OrbitalElements> = {
  Mercury: {
    a: 0.38709927, e: 0.20563593, i: 7.00497902,
    L: 252.25032350, wBar: 77.45779628, Omega: 48.33076593,
    aRate: 0.00000037, eRate: 0.00001906, iRate: -0.00594749,
    LRate: 149472.67411175, wBarRate: 0.16047689, OmegaRate: -0.12534081,
  },
  Venus: {
    a: 0.72333566, e: 0.00677672, i: 3.39467605,
    L: 181.97909950, wBar: 131.60246718, Omega: 76.67984255,
    aRate: 0.00000390, eRate: -0.00004107, iRate: -0.00078890,
    LRate: 58517.81538729, wBarRate: 0.00268329, OmegaRate: -0.27769418,
  },
  Earth: {
    a: 1.00000261, e: 0.01671123, i: -0.00001531,
    L: 100.46457166, wBar: 102.93768193, Omega: 0.0,
    aRate: 0.00000562, eRate: -0.00004392, iRate: -0.01294668,
    LRate: 35999.37244981, wBarRate: 0.32327364, OmegaRate: 0.0,
  },
  Mars: {
    a: 1.52371034, e: 0.09339410, i: 1.84969142,
    L: -4.55343205, wBar: -23.94362959, Omega: 49.55953891,
    aRate: 0.00001847, eRate: 0.00007882, iRate: -0.00813131,
    LRate: 19140.30268499, wBarRate: 0.44441088, OmegaRate: -0.29257343,
  },
  Jupiter: {
    a: 5.20288700, e: 0.04838624, i: 1.30439695,
    L: 34.39644051, wBar: 14.72847983, Omega: 100.47390909,
    aRate: -0.00011607, eRate: -0.00013253, iRate: -0.00183714,
    LRate: 3034.74612775, wBarRate: 0.21252668, OmegaRate: 0.20469106,
  },
  Saturn: {
    a: 9.53667594, e: 0.05386179, i: 2.48599187,
    L: 49.95424423, wBar: 92.59887831, Omega: 113.66242448,
    aRate: -0.00125060, eRate: -0.00050991, iRate: 0.00193609,
    LRate: 1222.49362201, wBarRate: -0.41897216, OmegaRate: -0.28867794,
  },
  Uranus: {
    a: 19.18916464, e: 0.04725744, i: 0.77263783,
    L: 313.23810451, wBar: 170.95427630, Omega: 74.01692503,
    aRate: -0.00196176, eRate: -0.00004397, iRate: -0.00242939,
    LRate: 428.48202785, wBarRate: 0.40805281, OmegaRate: 0.04240589,
  },
  Neptune: {
    a: 30.06992276, e: 0.00859048, i: 1.77004347,
    L: -55.12002969, wBar: 44.96476227, Omega: 131.78422574,
    aRate: 0.00026291, eRate: 0.00005105, iRate: 0.00035372,
    LRate: 218.45945325, wBarRate: -0.32241464, OmegaRate: -0.00508664,
  },
};

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

// Solve Kepler's equation M = E - e*sin(E) using Newton's method
function solveKepler(M: number, e: number, tolerance = 1e-8): number {
  let E = M;
  for (let i = 0; i < 100; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < tolerance) break;
  }
  return E;
}

export interface PlanetRealPosition {
  name: string;
  x: number; // AU from Sun
  y: number;
  z: number;
  eclipticLon: number; // degrees
  eclipticLat: number; // degrees
  distanceAU: number;
  angle: number; // angle for display
}

export function calculatePlanetPositions(date: Date): PlanetRealPosition[] {
  // Julian date calculation
  const JD = dateToJD(date);
  // Julian centuries from J2000.0
  const T = (JD - 2451545.0) / 36525.0;

  const positions: PlanetRealPosition[] = [];

  for (const [name, elements] of Object.entries(ORBITAL_ELEMENTS)) {
    // Calculate current orbital elements
    const a = elements.a + elements.aRate * T;
    const e = elements.e + elements.eRate * T;
    const I = elements.i + elements.iRate * T;
    const L = elements.L + elements.LRate * T;
    const wBar = elements.wBar + elements.wBarRate * T;
    const Omega = elements.Omega + elements.OmegaRate * T;

    // Mean anomaly
    let M = L - wBar;
    // Normalize to 0-360
    M = ((M % 360) + 360) % 360;
    const Mrad = toRadians(M);

    // Solve Kepler's equation
    const E = solveKepler(Mrad, e);

    // Position in orbital plane
    const xp = a * (Math.cos(E) - e);
    const yp = a * Math.sqrt(1 - e * e) * Math.sin(E);

    // Arguments of perihelion and ascending node
    const w = wBar - Omega;
    const wRad = toRadians(w);
    const OmRad = toRadians(Omega);
    const IRad = toRadians(I);

    // Transform to ecliptic coordinates
    const cosW = Math.cos(wRad);
    const sinW = Math.sin(wRad);
    const cosO = Math.cos(OmRad);
    const sinO = Math.sin(OmRad);
    const cosI = Math.cos(IRad);
    const sinI = Math.sin(IRad);

    const x = (cosW * cosO - sinW * sinO * cosI) * xp + (-sinW * cosO - cosW * sinO * cosI) * yp;
    const y = (cosW * sinO + sinW * cosO * cosI) * xp + (-sinW * sinO + cosW * cosO * cosI) * yp;
    const z = (sinW * sinI) * xp + (cosW * sinI) * yp;

    // Ecliptic longitude and latitude
    const eclLon = ((toDegrees(Math.atan2(y, x)) % 360) + 360) % 360;
    const eclLat = toDegrees(Math.atan2(z, Math.sqrt(x * x + y * y)));
    const dist = Math.sqrt(x * x + y * y + z * z);

    positions.push({
      name,
      x,
      y,
      z,
      eclipticLon: eclLon,
      eclipticLat: eclLat,
      distanceAU: dist,
      angle: toRadians(eclLon),
    });
  }

  return positions;
}

function dateToJD(date: Date): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate() +
    date.getUTCHours() / 24 +
    date.getUTCMinutes() / 1440 +
    date.getUTCSeconds() / 86400;

  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }

  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);

  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
}

// Get angle for display based on real position
export function getDisplayAngle(position: PlanetRealPosition): number {
  return position.angle;
}
