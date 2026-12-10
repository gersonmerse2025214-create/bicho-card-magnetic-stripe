/**
 * Ejemplo de uso en JavaScript puro
 */

const { generateMagneticStripe, generateTrack1, generateTrack2 } = require("../src/magneticStripe.js");

// Ejemplo 1: Generar ambos tracks
const result = generateMagneticStripe("4111111111111111", "12/28", {
  name: "ORELLANA/GERSON",
  serviceCode: "101",
  cvv: "123",
  includeLRC: false
});

console.log("Track 1:", result.track1);
console.log("Track 2:", result.track2);

// Ejemplo 2: Solo Track 2
const track2 = generateTrack2("4111111111111111", "12/28", "101", "123");
console.log("Solo Track 2:", track2);

// Ejemplo 3: Solo Track 1
const track1 = generateTrack1("4111111111111111", "12/28", "ORELLANA/GERSON", "101", "123");
console.log("Solo Track 1:", track1);
