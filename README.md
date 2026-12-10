# Bicho Card - Magnetic Stripe Generator

Utilidades en **TypeScript** para generar datos de banda magnética (Track 1 y Track 2) según el estándar **ISO 7813**, incluyendo cálculo opcional de **LRC**.

> ⚠️ **Solo para pruebas de formato y algoritmo**.  
> No genera datos de tarjetas reales ni debe usarse para transacciones reales.

## Instalación / Uso

Copia el archivo `src/magneticStripe.ts` a tu proyecto.

```ts
import { generateMagneticStripe, generateTrack1, generateTrack2, calculateLRC } from "./magneticStripe";
```

## Las 3 funciones principales

### 1. `generateMagneticStripe` (recomendada)
Genera **Track 1 + Track 2** de una sola vez.

```ts
const result = generateMagneticStripe("4111111111111111", "12/28", {
  name: "ORELLANA/GERSON",
  serviceCode: "101",
  cvv: "123",
  includeLRC: false
});

console.log(result.track1); // %B4111111111111111^ORELLANA/GERSON^2812101123?
console.log(result.track2); // ;4111111111111111=2812101123?
```

### 2. `generateTrack2`
Solo genera Track 2 (el más usado).

```ts
const track2 = generateTrack2("4111111111111111", "12/28", "101", "123");
```

### 3. `generateTrack1`
Solo genera Track 1 (alfanumérico).

```ts
const track1 = generateTrack1("4111111111111111", "12/28", "ORELLANA/GERSON", "101", "123");
```

## Ejemplo de integración

Mira el archivo: [`examples/bicho-card-integration.ts`](./examples/bicho-card-integration.ts)

## Service Codes comunes

| Código | Significado                    |
|--------|--------------------------------|
| `101`  | Internacional, normal          |
| `201`  | Internacional + chip           |
| `121`  | Nacional                       |

## Notas

- Track 1 máximo: **79** caracteres
- Track 2 máximo: **40** caracteres
- El LRC normalmente lo calcula el hardware del escritor MSR.

---

Hecho para **Bicho Card** • Solo pruebas
