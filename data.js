export const CATEGORIES = {
  income:   ["Main Salary", "Second Salary / Partner", "Side Hustle / Business", "Rental Income", "Freelance / Contract", "Remittances Received", "Dividends / Investment", "Other Income"],
  fixed:    ["Rent / Mortgage", "Electricity Bill", "Water Bill", "Generator Fuel", "Transport / Bus / Trotro", "Car Loan", "Car Insurance", "Fuel / Petrol", "Mobile Data / Airtime", "Internet (Home)", "Cable TV (DSTV / StarTimes)", "Health Insurance", "Life Insurance", "Loan Repayment", "School Fees", "School Supplies", "Tutoring / Lessons", "Church / Mosque Offerings", "Family Support / Solidarity", "Susu / Chama / Stokvel"],
  variable: ["Food / Market / Groceries", "Cooking Gas / Charcoal", "Clothing & Footwear", "Healthcare / Pharmacy", "Personal Care / Haircut", "Entertainment / Outings", "Children Pocket Money", "Eating Out / Takeaway", "Gifts & Celebrations", "Home Repairs / Maintenance", "Emergency / Unforeseen", "Other Variable Expense"],
  savings:  ["Emergency Fund", "Investment / Stocks / Crypto", "Goal Savings (School, Travel…)", "Pension / Retirement"],
};

// Excel cell mapping: category name -> {planned col, actual col, row}
export const EXCEL_MAP = {
  income: {
    "Main Salary":               { planned: "C", actual: "D", row: 8 },
    "Second Salary / Partner":   { planned: "C", actual: "D", row: 9 },
    "Side Hustle / Business":    { planned: "C", actual: "D", row: 10 },
    "Rental Income":             { planned: "C", actual: "D", row: 11 },
    "Freelance / Contract":      { planned: "C", actual: "D", row: 12 },
    "Remittances Received":      { planned: "C", actual: "D", row: 13 },
    "Dividends / Investment":    { planned: "C", actual: "D", row: 14 },
    "Other Income":              { planned: "C", actual: "D", row: 15 },
  },
  fixed: {
    "Rent / Mortgage":           { planned: "H", actual: "I", row: 9 },
    "Electricity Bill":          { planned: "H", actual: "I", row: 10 },
    "Water Bill":                { planned: "H", actual: "I", row: 11 },
    "Generator Fuel":            { planned: "H", actual: "I", row: 12 },
    "Transport / Bus / Trotro":  { planned: "H", actual: "I", row: 14 },
    "Car Loan":                  { planned: "H", actual: "I", row: 15 },
    "Car Insurance":             { planned: "H", actual: "I", row: 16 },
    "Fuel / Petrol":             { planned: "H", actual: "I", row: 17 },
    "Mobile Data / Airtime":     { planned: "H", actual: "I", row: 19 },
    "Internet (Home)":           { planned: "H", actual: "I", row: 20 },
    "Cable TV (DSTV / StarTimes)":{ planned: "H", actual: "I", row: 21 },
    "Health Insurance":          { planned: "H", actual: "I", row: 23 },
    "Life Insurance":            { planned: "H", actual: "I", row: 24 },
    "Loan Repayment":            { planned: "H", actual: "I", row: 25 },
    "School Fees":               { planned: "H", actual: "I", row: 27 },
    "School Supplies":           { planned: "H", actual: "I", row: 28 },
    "Tutoring / Lessons":        { planned: "H", actual: "I", row: 29 },
    "Church / Mosque Offerings": { planned: "H", actual: "I", row: 31 },
    "Family Support / Solidarity":{ planned: "H", actual: "I", row: 32 },
    "Susu / Chama / Stokvel":    { planned: "H", actual: "I", row: 33 },
  },
  variable: {
    "Food / Market / Groceries": { planned: "H", actual: "I", row: 38 },
    "Cooking Gas / Charcoal":    { planned: "H", actual: "I", row: 39 },
    "Clothing & Footwear":       { planned: "H", actual: "I", row: 40 },
    "Healthcare / Pharmacy":     { planned: "H", actual: "I", row: 41 },
    "Personal Care / Haircut":   { planned: "H", actual: "I", row: 42 },
    "Entertainment / Outings":   { planned: "H", actual: "I", row: 43 },
    "Children Pocket Money":     { planned: "H", actual: "I", row: 44 },
    "Eating Out / Takeaway":     { planned: "H", actual: "I", row: 45 },
    "Gifts & Celebrations":      { planned: "H", actual: "I", row: 46 },
    "Home Repairs / Maintenance":{ planned: "H", actual: "I", row: 47 },
    "Emergency / Unforeseen":    { planned: "H", actual: "I", row: 48 },
    "Other Variable Expense":    { planned: "H", actual: "I", row: 49 },
  },
  savings: {
    "Emergency Fund":            { planned: "C", actual: "D", row: 20 },
    "Investment / Stocks / Crypto":{ planned: "C", actual: "D", row: 21 },
    "Goal Savings (School, Travel…)":{ planned: "C", actual: "D", row: 22 },
    "Pension / Retirement":      { planned: "C", actual: "D", row: 23 },
  },
};

export const TABS = [
  { key: "income",   label: { fr: "Revenus",  en: "Income"   }, color: "#16a34a" },
  { key: "fixed",    label: { fr: "Fixe",     en: "Fixed"    }, color: "#dc2626" },
  { key: "variable", label: { fr: "Variable", en: "Variable" }, color: "#ea580c" },
  { key: "savings",  label: { fr: "Épargne",  en: "Savings"  }, color: "#2563eb" },
];

export const CURRENCIES = ["FCFA", "$", "€", "₦", "GH₵", "KSh", "R"];

export const MONTHS_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const MONTHS_FR = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];

export const emptyBudget = () => ({
  income:   Object.fromEntries(CATEGORIES.income.map(k   => [k, ""])),
  fixed:    Object.fromEntries(CATEGORIES.fixed.map(k    => [k, ""])),
  variable: Object.fromEntries(CATEGORIES.variable.map(k => [k, ""])),
  savings:  Object.fromEntries(CATEGORIES.savings.map(k  => [k, ""])),
});

export const sum = obj => Object.values(obj).reduce((a, v) => a + (parseFloat(v) || 0), 0);

export const TX = {
  fr: {
    dashboard:"Accueil", assistant:"Assistant IA", budget:"Budget", history:"Historique", settings:"Paramètres",
    income:"Revenus", expenses:"Dépenses", savings:"Épargne", balance:"Solde",
    onTrack:"Vous êtes dans le bon 🎉", overspending:"Attention dépassement ⚠️",
    emptyTitle:"Budget vide", emptyDesc:"Parlez à l'IA pour remplir votre budget automatiquement",
    startAI:"Démarrer avec l'IA →",
    chatTitle:"Assistant IA", chatDesc:"Décrivez vos finances — je remplis votre budget",
    chatPlaceholder:"Ex: J'ai gagné 500 000 FCFA, payé 120 000 de loyer...",
    chatWelcome:"Bonjour ! 👋\n\nDécrivez vos revenus et dépenses en langage naturel et je remplirai votre budget automatiquement.\n\nExemple : \"J'ai gagné 500 000 FCFA de salaire, payé 120 000 de loyer et 30 000 d'électricité\"",
    budgetTitle:"Mon Budget", budgetDesc:"Modifiez directement ou utilisez l'IA",
    exportExcel:"⬇ Exporter Excel", reset:"Réinitialiser",
    subtotal:"Sous-total",
    historyTitle:"Historique", currentMonth:"Mois en cours", noData:"Aucune donnée",
    settingsTitle:"Paramètres", currency:"Devise", language:"Langue", theme:"Thème", dark:"Sombre", light:"Clair",
    apiError:"Quota dépassé. Réessayez dans quelques secondes.",
    tips:"Conseils", tip1:"Mentionnez montants et catégories", tip2:"Tout en une seule phrase possible", tip3:"Ex: salaire 500 000, loyer 120 000",
    exportMonth:"Mois à exporter",
  },
  en: {
    dashboard:"Home", assistant:"AI Assistant", budget:"Budget", history:"History", settings:"Settings",
    income:"Income", expenses:"Expenses", savings:"Savings", balance:"Balance",
    onTrack:"You're on track 🎉", overspending:"Overspending ⚠️",
    emptyTitle:"Budget is empty", emptyDesc:"Talk to the AI to fill your budget automatically",
    startAI:"Start with AI →",
    chatTitle:"AI Assistant", chatDesc:"Describe your finances — I'll fill your budget",
    chatPlaceholder:"e.g. I earned $500 salary, paid $120 rent...",
    chatWelcome:"Hello! 👋\n\nDescribe your income and expenses in plain language and I'll fill your budget automatically.\n\nExample: \"I earned $500 salary, paid $120 rent and $30 electricity\"",
    budgetTitle:"My Budget", budgetDesc:"Edit directly or use the AI",
    exportExcel:"⬇ Export Excel", reset:"Reset",
    subtotal:"Subtotal",
    historyTitle:"History", currentMonth:"Current month", noData:"No data",
    settingsTitle:"Settings", currency:"Currency", language:"Language", theme:"Theme", dark:"Dark", light:"Light",
    apiError:"Quota exceeded. Please retry in a few seconds.",
    tips:"Tips", tip1:"Mention amounts with categories", tip2:"You can say everything in one sentence", tip3:"e.g. salary 500, rent 120",
    exportMonth:"Month to export",
  },
};
