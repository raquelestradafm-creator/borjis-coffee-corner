export const MACHINE_OPTIONS = ["Italiana", "Espresso", "V60", "Pour Over"];
export const COFFEE_OPTIONS = ["Molido", "En grano"];
export const PEOPLE_OPTIONS = ["1 persona", "2 personas"];
export const PRESSURE_OPTIONS = ["Baja", "Media", "Alta", "Personalizada"];
export const PUCKSCREEN_OPTIONS = ["No", "1mm", "2mm"];
export const QUICK_RESULTS = [
  "Delicioso",
  "Rico",
  "Normal",
  "Ácido",
  "Amargo",
  "Aguado",
  "Muy fuerte",
  "Repetiría",
  "No repetiría"
];

// Keys for localStorage
export const BRANDS_KEY = "diario-cafe.marcas";

export function loadBrands() {
  try {
    const parsed = JSON.parse(localStorage.getItem(BRANDS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBrands(brands) {
  localStorage.setItem(BRANDS_KEY, JSON.stringify(brands));
}

export const emptyForm = () => ({
  date: new Date().toISOString().slice(0, 10),
  machine: "",
  coffeeType: "",
  people: "",
  brand: "",
  model: "",
  pressure: "",
  customBars: "",
  grams: "",
  grindLevel: "",
  puckscreen: "",
  overall: 0,
  sweetness: 3,
  acidity: 3,
  bitterness: 3,
  body: 3,
  balance: 3,
  quickResults: [],
  note: ""
});
