type LocalPrice = {
  /** Total aproximado, con impuestos, en la moneda del país. */
  amount: string;
  /** Frase para el hero y el cierre. */
  line: string;
  /** Aclaración junto al botón de la tarjeta de precio. */
  note: string;
};

const converted = (country: string, amount: string, tax = ''): LocalPrice => ({
  amount: `Unos ${amount}`,
  line: `En ${country} pagas unos ${amount}${tax}`,
  note: `En ${country} el total es de unos ${amount}${tax}. Verás el monto exacto antes de pagar; puede variar un poco con el tipo de cambio.`,
});

// Totales vistos en el checkout de Hotmart, redondeados hacia arriba (MX y CO el 2026-12-31, el resto el 2026-12-26):
// MX 417.60, CL 21.639, PE 64.00, CO 62.264, EC 17.00. Revisar si cambia el precio o el tipo de cambio.
const MX = converted('México', '$420 MXN', ', IVA incluido');
const CL = converted('Chile', '$21.700 CLP', ', IVA incluido');
const PE = converted('Perú', 'S/ 64');
const CO = converted('Colombia', '$62.500 COP');
const EC: LocalPrice = {
  amount: 'Pago único',
  line: 'En Ecuador el total es $17 USD',
  note: 'En Ecuador el total es $17 USD. Verás el monto exacto antes de pagar.',
};

const BY_TIME_ZONE: Record<string, LocalPrice> = {
  'America/Santiago': CL,
  'America/Punta_Arenas': CL,
  'America/Coyhaique': CL,
  'Pacific/Easter': CL,
  'America/Lima': PE,
  'America/Bogota': CO,
  'America/Guayaquil': EC,
  'Pacific/Galapagos': EC,
};

for (const city of [
  'Mexico_City', 'Cancun', 'Merida', 'Monterrey', 'Matamoros', 'Chihuahua', 'Ciudad_Juarez',
  'Ojinaga', 'Hermosillo', 'Mazatlan', 'Bahia_Banderas', 'Tijuana',
]) {
  BY_TIME_ZONE[`America/${city}`] = MX;
}

/** Precio del país según la zona horaria del teléfono; null si no lo conocemos. */
export const LOCAL_PRICE: LocalPrice | null =
  BY_TIME_ZONE[Intl.DateTimeFormat().resolvedOptions().timeZone] ?? null;
