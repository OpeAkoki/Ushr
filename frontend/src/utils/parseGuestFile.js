import { readSheet } from "read-excel-file/browser";

const NAME_HEADERS = ["name", "guest name", "guest"];
const TABLE_HEADERS = ["table", "table number", "table no", "table #"];
const SEAT_HEADERS = ["seat", "seat number", "seat no", "seat #"];

function normalizeHeader(h) {
  return String(h ?? "").trim().toLowerCase();
}

function cellToString(cell) {
  if (cell === null || cell === undefined) return "";
  if (cell instanceof Date) return cell.toLocaleDateString();
  return String(cell).trim();
}

// Minimal CSV line splitter — handles quoted fields containing commas/quotes.
function parseCsvText(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

async function readRows(file) {
  if (file.name.toLowerCase().endsWith(".csv")) {
    const text = await file.text();
    return parseCsvText(text);
  }
  return readSheet(file);
}

export async function parseGuestFile(file) {
  let rows;
  try {
    rows = await readRows(file);
  } catch {
    return { guests: [], skipped: 0, error: "Could not read that file. Use a .xlsx or .csv file." };
  }

  if (!rows || rows.length === 0) {
    return { guests: [], skipped: 0, error: "That file is empty." };
  }

  const header = rows[0].map(normalizeHeader);
  const nameIdx = header.findIndex((h) => NAME_HEADERS.includes(h));
  const tableIdx = header.findIndex((h) => TABLE_HEADERS.includes(h));
  const seatIdx = header.findIndex((h) => SEAT_HEADERS.includes(h));

  if (nameIdx === -1) {
    return {
      guests: [],
      skipped: 0,
      error: 'Could not find a "Name" column. The first row should have a header like "Name".',
    };
  }

  let skipped = 0;
  const guests = [];
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const name = cellToString(row[nameIdx]);
    if (!name) {
      skipped++;
      continue;
    }
    const table = tableIdx !== -1 ? cellToString(row[tableIdx]) : "";
    const seat = seatIdx !== -1 ? cellToString(row[seatIdx]) : "";
    guests.push({ name, table, seat });
  }

  return { guests, skipped, error: null };
}
