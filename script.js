// ================= NUMBER WORD MAPS =================
const th_val = ['', 'thousand', 'million', 'billion', 'trillion'];
const dg_val = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const tn_val = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tw_val = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

// ================= CURRENCY CONFIG =================
const currencyConfig = {
  // ===== AMERICAS =====
  USD: { currency: "Dollars", decimal: "Cents" },          // United States
  CAD: { currency: "Dollars", decimal: "Cents" },          // Canada
  MXN: { currency: "Pesos", decimal: "Centavos" },         // Mexico
  BRL: { currency: "Reais", decimal: "Centavos" },         // Brazil
  ARS: { currency: "Pesos", decimal: "Centavos" },         // Argentina
  CLP: { currency: "Pesos", decimal: "Centavos" },         // Chile
  COP: { currency: "Pesos", decimal: "Centavos" },         // Colombia

  // ===== EUROPE =====
  GBP: { currency: "Pounds", decimal: "Pence" },           // United Kingdom
  EUR: { currency: "Euros", decimal: "Cents" },            // Eurozone
  CHF: { currency: "Swiss Francs", decimal: "Rappen" },    // Switzerland
  SEK: { currency: "Kronor", decimal: "Öre" },             // Sweden
  NOK: { currency: "Kroner", decimal: "Øre" },             // Norway
  DKK: { currency: "Kroner", decimal: "Øre" },             // Denmark
  PLN: { currency: "Zloty", decimal: "Groszy" },            // Poland
  CZK: { currency: "Koruna", decimal: "Heller" },          // Czech Republic
  HUF: { currency: "Forints", decimal: "Fillér" },         // Hungary
  RON: { currency: "Lei", decimal: "Bani" },               // Romania

  // ===== ASIA =====
  INR: { currency: "Rupees", decimal: "Paise" },            // India
  PKR: { currency: "Rupees", decimal: "Paisa" },            // Pakistan
  BDT: { currency: "Taka", decimal: "Poisha" },             // Bangladesh
  LKR: { currency: "Rupees", decimal: "Cents" },            // Sri Lanka
  CNY: { currency: "Yuan", decimal: "Fen" },                // China
  JPY: { currency: "Yen", decimal: "" },                    // Japan (no decimal)
  KRW: { currency: "Won", decimal: "" },                    // South Korea
  SGD: { currency: "Dollars", decimal: "Cents" },           // Singapore
  MYR: { currency: "Ringgit", decimal: "Sen" },             // Malaysia
  THB: { currency: "Baht", decimal: "Satang" },             // Thailand
  IDR: { currency: "Rupiah", decimal: "Sen" },              // Indonesia
  PHP: { currency: "Pesos", decimal: "Centavos" },          // Philippines
  VND: { currency: "Dong", decimal: "" },                   // Vietnam

  // ===== MIDDLE EAST =====
  AED: { currency: "Dirhams", decimal: "Fils" },            // UAE
  SAR: { currency: "Riyals", decimal: "Halalas" },          // Saudi Arabia
  QAR: { currency: "Riyals", decimal: "Dirhams" },          // Qatar
  KWD: { currency: "Dinars", decimal: "Fils" },             // Kuwait
  BHD: { currency: "Dinars", decimal: "Fils" },             // Bahrain
  OMR: { currency: "Rials", decimal: "Baisa" },             // Oman
  ILS: { currency: "Shekels", decimal: "Agorot" },          // Israel

  // ===== AFRICA =====
  ZAR: { currency: "Rand", decimal: "Cents" },              // South Africa
  NGN: { currency: "Naira", decimal: "Kobo" },              // Nigeria
  GHS: { currency: "Cedis", decimal: "Pesewas" },           // Ghana
  KES: { currency: "Shillings", decimal: "Cents" },         // Kenya
  UGX: { currency: "Shillings", decimal: "" },              // Uganda
  TZS: { currency: "Shillings", decimal: "Cents" },         // Tanzania
  MAD: { currency: "Dirhams", decimal: "Centimes" },        // Morocco
  EGP: { currency: "Pounds", decimal: "Piastres" },         // Egypt

  // ===== OCEANIA =====
  AUD: { currency: "Dollars", decimal: "Cents" },           // Australia
  NZD: { currency: "Dollars", decimal: "Cents" }            // New Zealand
};
const currencySelect = document.getElementById("currency");

for (const [code, info] of Object.entries(currencyConfig)) {
  const option = document.createElement("option");
  option.value = code;
  option.text = `${code} – ${info.currency}`;
  currencySelect.appendChild(option);
}

// ================= EVENT BINDING =================
document.getElementById("convertBtn").addEventListener("click", handleConvert);

// ================= MAIN HANDLER =================
function handleConvert() {
  const amount = document.getElementById("amount").value;
  const currency = document.getElementById("currency").value;
  const output = document.getElementById("output");

  if (!amount) {
    output.innerText = "Please enter an amount";
    return;
  }

  output.innerText = convertAmountToWords(amount, currency);
}

// ================= CORE LOGIC =================
function convertAmountToWords(amount, currencyCode) {
  if (!currencyConfig[currencyCode]) {
    return "Currency not defined";
  }

  const { currency, decimal } = currencyConfig[currencyCode];
  let numString = amount.toString();
  let words = "";

  if (!numString.includes(".")) {
    words = toProperCase(toWordsConvert(numString)) + " " + currency + " Only";
  } else {
    const parts = numString.split(".");
    const whole = parts[0];
    const fraction = parts[1];

    words = toProperCase(toWordsConvert(whole)) + " " + currency;

    if (parseInt(fraction, 10) > 0) {
      words += " And " + toProperCase(toWordsConvert(fraction)) + " " + decimal;
    } else {
      words += " Only";
    }
  }

  return words.replace(/\s+/g, " ").trim();
}

// ================= NUMBER TO WORDS =================
function toWordsConvert(s) {
  s = s.toString().replace(/[\, ]/g, '');
  if (s != parseFloat(s)) return 'not a number';
  if (s.length > 15) return 'too big';

  let x_val = s.length;
  let n_val = s.split('');
  let str_val = '';
  let sk_val = 0;

  for (let i = 0; i < x_val; i++) {
    if ((x_val - i) % 3 === 2) {
      if (n_val[i] === '1') {
        str_val += tn_val[Number(n_val[i + 1])] + ' ';
        i++;
        sk_val = 1;
      } else if (n_val[i] !== '0') {
        str_val += tw_val[n_val[i] - 2] + ' ';
        sk_val = 1;
      }
    } else if (n_val[i] !== '0') {
      str_val += dg_val[n_val[i]] + ' ';
      if ((x_val - i) % 3 === 0) {
        str_val += 'hundred ';
      }
      sk_val = 1;
    }

    if ((x_val - i) % 3 === 1) {
      if (sk_val) {
        str_val += th_val[(x_val - i - 1) / 3] + ' ';
      }
      sk_val = 0;
    }
  }

  return str_val;
}

// ================= HELPER =================
function toProperCase(str) {
  return str.replace(/\w\S*/g, txt =>
    txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
}
