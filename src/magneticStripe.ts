/**
 * Magnetic Stripe Track Generator (ISO 7813)
 * Para uso exclusivo en pruebas con Bicho Card.
 * No genera datos de tarjetas reales.
 */

/**
 * Calcula el LRC (Longitudinal Redundancy Check)
 * según ISO 7811 / 7813
 */
export function calculateLRC(trackData: string): string {
  let lrc = 0;

  for (let i = 0; i < trackData.length; i++) {
    lrc ^= trackData.charCodeAt(i);
  }

  return String.fromCharCode(lrc);
}

/**
 * Normaliza diferentes formatos de fecha a YYMM
 */
function normalizeExpiry(expiry: string): string {
  const cleaned = expiry.replace(/\D/g, "");

  if (cleaned.length === 4) {
    const firstTwo = parseInt(cleaned.slice(0, 2), 10);
    // Si > 12 → ya es YYMM
    if (firstTwo > 12) return cleaned;
    // Si no → es MMYY → convertimos a YYMM
    return cleaned.slice(2) + cleaned.slice(0, 2);
  }

  if (cleaned.length === 6) {
    // MMYYYY → YYMM
    return cleaned.slice(4, 6) + cleaned.slice(0, 2);
  }

  throw new Error(`Formato de fecha no válido: ${expiry}`);
}

/**
 * Genera Track 2 (numérico) según ISO 7813
 */
export function generateTrack2(
  pan: string,
  expiry: string,
  serviceCode: string = "101",
  discretionary: string = "",
  includeLRC: boolean = false
): string {
  const cleanPan = pan.replace(/\D/g, "");
  const yyMm = normalizeExpiry(expiry);
  const cleanService = serviceCode.replace(/\D/g, "").padStart(3, "0").slice(0, 3);
  const cleanDisc = discretionary.replace(/\D/g, "");

  let track2 = `;${cleanPan}=${yyMm}${cleanService}${cleanDisc}?`;

  if (track2.length > 40) {
    throw new Error(`Track 2 demasiado largo (${track2.length} caracteres). Máximo 40.`);
  }

  if (includeLRC) {
    track2 += calculateLRC(track2);
  }

  return track2;
}

/**
 * Genera Track 1 (alfanumérico) según ISO 7813
 * Formato: %B{PAN}^{NAME}^{YYMM}{ServiceCode}{Discretionary}?
 */
export function generateTrack1(
  pan: string,
  expiry: string,
  name: string = "TEST/CARD",
  serviceCode: string = "101",
  discretionary: string = "",
  includeLRC: boolean = false
): string {
  const cleanPan = pan.replace(/\D/g, "");
  const yyMm = normalizeExpiry(expiry);
  const cleanService = serviceCode.replace(/\D/g, "").padStart(3, "0").slice(0, 3);
  const cleanDisc = discretionary.replace(/\D/g, "");

  // Nombre: máximo 26 caracteres (APELLIDO/NOMBRE)
  const cleanName = name
    .toUpperCase()
    .replace(/[^A-Z /]/g, "")
    .slice(0, 26);

  let track1 = `%B${cleanPan}^${cleanName}^${yyMm}${cleanService}${cleanDisc}?`;

  if (track1.length > 79) {
    throw new Error(`Track 1 demasiado largo (${track1.length} caracteres). Máximo 79.`);
  }

  if (includeLRC) {
    track1 += calculateLRC(track1);
  }

  return track1;
}

/**
 * Genera ambos tracks de una vez
 */
export function generateMagneticStripe(
  pan: string,
  expiry: string,
  options?: {
    name?: string;
    serviceCode?: string;
    cvv?: string;
    includeLRC?: boolean;
  }
) {
  const {
    name = "TEST/CARD",
    serviceCode = "101",
    cvv = "",
    includeLRC = false
  } = options || {};

  return {
    track1: generateTrack1(pan, expiry, name, serviceCode, cvv, includeLRC),
    track2: generateTrack2(pan, expiry, serviceCode, cvv, includeLRC)
  };
}
