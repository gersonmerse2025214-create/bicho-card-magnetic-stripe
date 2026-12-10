# Bicho Card - Magnetic Stripe Generator

Utilidades en **TypeScript** para generar datos de banda magnética (Track 1 y Track 2) según el estándar **ISO 7813**, incluyendo cálculo opcional de **LRC**.

> ⚠️ **Solo para pruebas de formato y algoritmo**.  
> No genera datos de tarjetas reales ni debe usarse para transacciones reales.

## Instalación / Uso

Copia el archivo `src/magneticStripe.ts` a tu proyecto o impórtalo directamente.

```ts
import { generateMagneticStripe, generateTrack1, generateTrack2, calculateLRC } from "./src/magneticStripe";

// Ejemplo rápido
const result = generateMagneticStripe("4111111111111111", "12/28", {
  name: "ORELLANA/GERSON",
  serviceCode: "101",
  cvv: "123",
  includeLRC: false   // la mayoría de escritores MSR agregan el LRC automáticamente
});

console.log(result.track1);
// %B4111111111111111^ORELLANA/GERSON^2812101123?

console.log(result.track2);
// ;4111111111111111=2812101123?
```

## Funciones disponibles

| Función | Descripción |
|---------|-------------|
| `generateTrack1` | Genera Track 1 (alfanumérico) |
| `generateTrack2` | Genera Track 2 (numérico) |
| `generateMagneticStripe` | Genera ambos tracks |
| `calculateLRC` | Calcula el Longitudinal Redundancy Check |

## Service Codes comunes

- `101` → Internacional, normal (recomendado para pruebas)
- `201` → Internacional + chip
- `121` → Nacional

## Notas

- Track 1 máximo: **79** caracteres
- Track 2 máximo: **40** caracteres
- El LRC normalmente lo calcula el hardware del escritor MSR. Solo actívalo si lo necesitas explícitamente.

---

Hecho para **Bicho Card** • Solo pruebas
