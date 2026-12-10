/**
 * Ejemplo de integración de Magnetic Stripe en Bicho Card
 * Copia este código y adapta a tu proyecto.
 */

import { generateMagneticStripe, generateTrack1, generateTrack2 } from "../src/magneticStripe";

/**
 * Función de ejemplo que genera una tarjeta de prueba + banda magnética
 */
export function generarTarjetaCompleta() {
  // --- Aquí va tu lógica actual de Bicho Card ---
  const pan = "4111111111111111";          // Número generado con Luhn
  const expiry = "12/28";                  // Fecha generada
  const cvv = "123";                       // CVV generado
  const nombre = "ORELLANA/GERSON";        // Nombre opcional

  // Generar banda magnética
  const stripe = generateMagneticStripe(pan, expiry, {
    name: nombre,
    serviceCode: "101",
    cvv: cvv,
    includeLRC: false
  });

  return {
    pan,
    expiry,
    cvv,
    track1: stripe.track1,
    track2: stripe.track2
  };
}

// Ejemplo de uso rápido
const tarjeta = generarTarjetaCompleta();

console.log("PAN:", tarjeta.pan);
console.log("Track 1:", tarjeta.track1);
console.log("Track 2:", tarjeta.track2);

/**
 * Si solo quieres Track 2 (el más usado):
 */
export function soloTrack2(pan: string, expiry: string, cvv: string = "") {
  return generateTrack2(pan, expiry, "101", cvv);
}

/**
 * Si quieres Track 1 completo:
 */
export function soloTrack1(pan: string, expiry: string, name: string, cvv: string = "") {
  return generateTrack1(pan, expiry, name, "101", cvv);
}
