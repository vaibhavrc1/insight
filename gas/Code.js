/**
 * ============================================================================
 * WEALTH & SAVINGS PORTFOLIO — MODULAR BACKEND ENGINE (Code.gs) - v106
 * ============================================================================
 */

var HISTORICAL_DATA = [
  ["2023-07-01", 88706.07, 100000, 126383.66, 500000, 151775, 89146, 122011.01, 0, 0, ""],
  ["2023-08-01", 145986.78, 100000, 126108.66, 500000, 151775, 93146, 115109, 0, 0, ""],
  ["2023-09-01", 43509.58, 100000, 51468.66, 500000, 151775, 97146, 338723, 0, 0, ""],
  ["2023-10-01", 48380.82, 100000, 50536.66, 500000, 151775, 101146, 377036, 0, 0, ""],
  ["2023-11-01", 16092.61, 100000, 25346.66, 500000, 151775, 105146, 565557, 0, 0, ""],
  ["2023-12-01", 13514.48, 100000, 15625.66, 500000, 151775, 109263, 644337, 0, 0, ""],
  ["2024-01-01", 25222.48, 105000, 25125.66, 500000, 151775, 113263, 681957, 0, 0, ""],
  ["2024-02-01", 19708.4, 110000, 25125.66, 500000, 151775, 117151, 721596, 0, 0, ""],
  ["2024-03-01", 20000.4, 125000, 15104.16, 500000, 151775, 121151, 768421, 0, 0, ""],
  ["2024-04-01", 20000.35, 140000, 25106.16, 300000, 162551, 125151, 1013533, 0, 0, ""],
  ["2024-05-01", 20848.95, 175000, 25106.16, 300000, 162551, 129151, 1102875, 0, 0, ""],
  ["2024-06-01", 15260.86, 210000, 20282.16, 300000, 162551, 133151, 1180849, 0, 0, ""],
  ["2024-07-01", 21474.65, 235000, 25046.16, 300000, 162551, 137151, 1228214, 0, 0, ""],
  ["2024-08-01", 26035.45, 265000, 25216.16, 300000, 162551, 141151, 1233079, 0, 0, ""],
  ["2024-09-01", 26171.14, 270000, 25372.16, 350000, 162551, 145151, 1264324, 0, 0, ""],
  ["2024-10-01", 24303.45, 285000, 25372.16, 350000, 162551, 149151, 1248580, 0, 0, ""],
  ["2024-11-01", 29970.45, 333000, 30372.16, 350000, 212551, 153151, 1253692, 0, 0, ""],
  ["2024-12-01", 30177.45, 375000, 30662.16, 350000, 212551, 163998, 1246548, 0, 0, ""],
  ["2025-01-01", 29510.15, 390000, 60162.16, 350000, 212551, 168366, 1219961, 0, 0, ""],
  ["2025-02-01", 31667.21, 405000, 29862.16, 350000, 212551, 168366, 1154493, 0, 0, ""],
  ["2025-03-01", 29676.42, 420000, 29998.02, 394664, 212551, 168366, 1255575, 0, 0, ""],
  ["2025-04-01", 143139.91, 355000, 30229.02, 350000, 225275, 177223, 1342645, 0, 0, ""],
  ["2025-05-01", 82751.42, 365000, 30229.02, 350000, 225275, 185959, 1497866, 0, 0, ""],
  ["2025-06-01", 31000, 375000, 32439.02, 400000, 225275, 190327, 1604132, 0, 0, ""],
  ["2025-07-01", 50719.78, 375000, 50439.02, 400000, 225275, 190327, 1786940, 0, 0, ""],
  ["2025-08-01", 50690.46, 355000, 50439.02, 450000, 225275, 216667, 1802213, 0, 0, ""],
  ["2025-09-01", 50456.3, 385000, 50714.02, 450000, 225275, 227321, 1881057, 0, 0, ""],
  ["2025-10-01", 96841.07, 385000, 50714.02, 450000, 225275, 227321, 1947008, 0, 0, ""],
  ["2025-11-01", 176841.07, 385000, 50714.02, 450000, 225275, 254020, 1947008, 0, 0, "Unstable and simulated with +80,000 in bank because of car purchase"],
  ["2025-12-01", 49956.66, 390000, 49921.02, 400000, 225275, 264674, 2033146, 46982.15, 34732.18, ""],
  ["2026-01-01", 50330.6, 360000, 49890.02, 400000, 225275, 275328, 2075089, 65758.65, 50905, ""],
  ["2026-02-01", 47252.27, 395000, 37542, 450000, 225275, 285982, 2028752, 70351.68, 52313.23, ""],
  ["2026-03-01", 51647.86, 335000, 49867, 450000, 241270, 296636, 1988202, 108282.94, 73371.26, "US-IRAN War"],
  ["2026-04-01", 50405.75, 335000, 50123.02, 450000, 241270, 307290, 2205827, 121159, 81767.84, ""],
  ["2026-05-01", 44662.85, 385000, 48849.02, 500000, 342270, 317813, 2187975, 155690.7, 109931.72, ""],
  ["2026-06-01", 45496.8, 385000, 47815.02, 200000, 342270, 328467, 2532272, 237251.32, 160449.75, ""],
  ["2026-07-01", 58634.89, 410000, 50738, 250000, 342270, 339212, 2576318, 241530.56, 155534.25, ""],
  ["2026-08-01", 47522.73, 410000, 38064.02, 250000, 342270, 374883, 2571728, 248500.8, 170992.08, ""],
  ["2026-09-01", 50575.73, 410000, 58251.02, 250000, 342270, 374883, 2588095, 283788.7, 194472.19, ""]
];

/**
 * Historical Monthly Reference Levels for Nifty 50, Gold (10g INR), and Silver (1kg INR)
 * Used to compute smooth Base-100 Market Reaction curves without rigid return comparisons.
 */
var MARKET_BENCHMARKS = {
  "2023-07": { nifty: 19753, gold: 60839, silver: 75684, repo: 6.50 },
  "2023-08": { nifty: 19254, gold: 59010, silver: 76500, repo: 6.50 },
  "2023-09": { nifty: 19638, gold: 59200, silver: 73800, repo: 6.50 },
  "2023-10": { nifty: 19080, gold: 60910, silver: 72900, repo: 6.50 },
  "2023-11": { nifty: 20133, gold: 62530, silver: 74600, repo: 6.50 },
  "2023-12": { nifty: 21731, gold: 63820, silver: 75200, repo: 6.50 },
  "2024-01": { nifty: 21726, gold: 59380, silver: 73200, repo: 6.50 },
  "2024-02": { nifty: 21983, gold: 59290, silver: 71900, repo: 6.50 },
  "2024-03": { nifty: 22327, gold: 63120, silver: 75600, repo: 6.50 },
  "2024-04": { nifty: 22605, gold: 68230, silver: 81400, repo: 6.50 },
  "2024-05": { nifty: 22489, gold: 70450, silver: 91200, repo: 6.50 },
  "2024-06": { nifty: 23969, gold: 71250, silver: 89600, repo: 6.50 },
  "2024-07": { nifty: 24951, gold: 71200, silver: 87300, repo: 6.50 },
  "2024-08": { nifty: 25236, gold: 71890, silver: 86900, repo: 6.50 },
  "2024-09": { nifty: 25811, gold: 72660, silver: 91500, repo: 6.50 },
  "2024-10": { nifty: 24205, gold: 73850, silver: 97400, repo: 6.50 },
  "2024-11": { nifty: 24131, gold: 74720, silver: 92800, repo: 6.50 },
  "2024-12": { nifty: 23645, gold: 77560, silver: 89500, repo: 6.50 },
  "2025-01": { nifty: 23757, gold: 74580, silver: 91500, repo: 6.50 },
  "2025-02": { nifty: 22356, gold: 80630, silver: 93200, repo: 6.25 },
  "2025-03": { nifty: 23765, gold: 87550, silver: 103900, repo: 6.25 },
  "2025-04": { nifty: 24587, gold: 91190, silver: 95300, repo: 6.00 },
  "2025-05": { nifty: 25008, gold: 95430, silver: 96000, repo: 6.00 },
  "2025-06": { nifty: 25783, gold: 96210, silver: 105400, repo: 5.50 },
  "2025-07": { nifty: 25027, gold: 98340, silver: 111000, repo: 5.50 },
  "2025-08": { nifty: 24596, gold: 105170, silver: 114000, repo: 5.50 },
  "2025-09": { nifty: 24782, gold: 117570, silver: 129300, repo: 5.50 },
  "2025-10": { nifty: 25901, gold: 127820, silver: 155900, repo: 5.25 },
  "2025-11": { nifty: 26386, gold: 130200, silver: 155000, repo: 5.25 },
  "2025-12": { nifty: 26130, gold: 134890, silver: 198200, repo: 5.25 },
  "2026-01": { nifty: 23005, gold: 145320, silver: 255600, repo: 5.25 },
  "2026-02": { nifty: 22876, gold: 148600, silver: 240700, repo: 5.25 },
  "2026-03": { nifty: 20290, gold: 147660, silver: 250000, repo: 5.25 },
  "2026-04": { nifty: 21802, gold: 146180, silver: 248600, repo: 5.25 },
  "2026-05": { nifty: 21395, gold: 148090, silver: 238200, repo: 5.25 },
  "2026-06": { nifty: 21683, gold: 145990, silver: 233100, repo: 5.25 },
  "2026-07": { nifty: 22154, gold: 144350, silver: 235000, repo: 5.25 },
  "2026-08": { nifty: 21879, gold: 147650, silver: 236800, repo: 5.25 },
  "2026-09": { nifty: 20554, gold: 147070, silver: 237000, repo: 5.25 },
  "2026-10": { nifty: 22650, gold: 148200, silver: 212800, repo: 5.50 },
  "2026-11": { nifty: 24537, gold: 148255, silver: 189957, repo: 5.50 }
};

var DEFAULT_MILESTONES = [
  { id: "ms-1", title: "₹50L Total Wealth Club", category: "net_worth", target: 5000000 },
  { id: "ms-2", title: "Mutual Fund Core Target", category: "mf", target: 3000000 },
  { id: "ms-3", title: "Gold & Silver Bullion Shield", category: "precious", target: 600000 },
  { id: "ms-4", title: "EPF Pillar", category: "epf", target: 500000 }
];

// Zero-PII default loan & card configuration (reconciled to statement as on 25 Dec 2026)
var ALLOWED_LOAN_TYPES = {
  home: true, car: true, personal: true, education: true, gold: true, credit_card: true
};
var DEFAULT_LOANS_SEED = [
  {
    id: "ln-sbi-car",
    name: "SBI Car Loan — Creta King IVT",
    type: "car",
    rateType: "Fixed",
    originalAmount: 400000,
    balance: 276569,
    rate: 8.75,
    totalMonths: 36,
    monthsCompleted: 12,
    emi: 12674,
    fundedFrom: "sbi_sav",
    startDate: "2025-12-16",
    startLabel: "16 Dec 2025",
    partPrepayPenaltyPct: 0,
    foreclosurePenaltyPct: 2.36,
    foreclosureFreeAfterMonth: 24
  },
  {
    id: "ln-hdfc-cc",
    name: "HDFC Diners Club Millennia",
    type: "credit_card",
    rateType: "Paid in Full",
    originalAmount: 0,
    balance: 0,
    isLtf: true,
    fundedFrom: "hdfc_sav",
    startLabel: "From Dec 2026",
    revolvingApr: 43.2,
    paidInFull: true,
    rate: 0,
    emi: 0
  }
];
var DEFAULT_LOAN_HISTORY_SEED = {
  "2025-12": 401534,
  "2026-01": 391753,
  "2026-02": 381627,
  "2026-03": 371698,
  "2026-04": 361609,
  "2026-05": 351531,
  "2026-06": 341297,
  "2026-07": 331068,
  "2026-08": 320763,
  "2026-09": 310308,
  "2026-10": 299849,
  "2026-11": 289243,
  "2026-12": 276569
};

var RUPEE_FORMAT = '[$\u20B9]#,##0.00;-[$\u20B9]#,##0.00;[$\u20B9]0.00';
var CHANGE_FORMAT = '+[$\u20B9]#,##0.00;-[$\u20B9]#,##0.00;[$\u20B9]0.00';
var DATE_FORMAT = 'yyyy-mm-dd';

/**
 * ============================================================================
 * SERVER-SIDE SECURITY VAULT (Salted SHA-256 + CacheService Session Tokens)
 * Zero plaintext PIN stored in client or server source code.
 * To rotate PIN manually, run setVaultPin("NEW6DIGIT") from Apps Script Editor.
 * ============================================================================
 */
var VAULT_PIN_SALT_SEED = "1cd30aa2894696d4ea9ad00381a61d19";
var VAULT_PIN_HASH_SEED = "9b664bb0416d0a4678ba447325f76e3be5b39a7bceef31610d205d36e8419b72";
var VAULT_SESSION_TTL_SEC = 21600; // 6 hours
var VAULT_MAX_ATTEMPTS = 5;
var VAULT_LOCKOUT_SHORT_MS = 60000;   // 60 seconds after 5 failures
var VAULT_LOCKOUT_LONG_MS = 300000;   // 5 minutes after 10+ failures
var ALLOWED_MILESTONE_CATS = {
  net_worth: true, mf: true, total_market: true, precious: true,
  gold: true, silver: true, total_bank: true, epf: true, sbi_ppf: true
};

function computePinHash_(salt, pin) {
  var bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(salt) + ":" + String(pin),
    Utilities.Charset.UTF_8
  );
  var hex = "";
  for (var i = 0; i < bytes.length; i++) {
    var b = (bytes[i] < 0) ? (bytes[i] + 256) : bytes[i];
    hex += ("0" + b.toString(16)).slice(-2);
  }
  return hex;
}

function constantTimeEqual_(a, b) {
  a = String(a || "");
  b = String(b || "");
  if (a.length !== b.length) return false;
  var diff = 0;
  for (var i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function getVaultConfig_() {
  var props = PropertiesService.getScriptProperties();
  var salt = props.getProperty("VAULT_PIN_SALT");
  var hash = props.getProperty("VAULT_PIN_HASH");
  var epoch = props.getProperty("VAULT_SESSION_EPOCH") || "1";
  if (!salt || !hash) {
    salt = VAULT_PIN_SALT_SEED;
    hash = VAULT_PIN_HASH_SEED;
    try {
      props.setProperties({
        VAULT_PIN_SALT: salt,
        VAULT_PIN_HASH: hash,
        VAULT_SESSION_EPOCH: epoch
      });
    } catch (e) {}
  }
  return { salt: salt, hash: hash, epoch: epoch };
}

function setVaultPin(newPin) {
  var pinStr = String(newPin || "").trim();
  if (!/^\d{6}$/.test(pinStr)) {
    throw new Error("PIN must be exactly 6 digits.");
  }
  var props = PropertiesService.getScriptProperties();
  var newSalt = Utilities.getUuid().replace(/-/g, "");
  var newHash = computePinHash_(newSalt, pinStr);
  var nextEpoch = String(Number(props.getProperty("VAULT_SESSION_EPOCH") || "1") + 1);
  props.setProperties({
    VAULT_PIN_SALT: newSalt,
    VAULT_PIN_HASH: newHash,
    VAULT_SESSION_EPOCH: nextEpoch
  });
  return { ok: true, message: "PIN updated and prior sessions invalidated." };
}

function verifyVaultPin(pin) {
  var cache = CacheService.getScriptCache();
  var now = Date.now();
  var lockUntil = Number(cache.get("VAULT_LOCKOUT_UNTIL") || "0");
  if (lockUntil > now) {
    var waitSec = Math.ceil((lockUntil - now) / 1000);
    return {
      ok: false,
      locked: true,
      retryAfterSec: waitSec,
      message: "Too many attempts • Try again in " + waitSec + "s"
    };
  }

  var pinStr = String(pin || "").trim();
  if (!/^\d{6}$/.test(pinStr)) {
    return { ok: false, locked: false, message: "PIN must be 6 digits" };
  }

  var cfg = getVaultConfig_();
  var computed = computePinHash_(cfg.salt, pinStr);
  if (constantTimeEqual_(computed, cfg.hash)) {
    cache.remove("VAULT_FAIL_COUNT");
    cache.remove("VAULT_LOCKOUT_UNTIL");
    var token = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "");
    cache.put("VT_" + token, JSON.stringify({ epoch: cfg.epoch, createdAt: now }), VAULT_SESSION_TTL_SEC);
    return { ok: true, token: token, expiresInSec: VAULT_SESSION_TTL_SEC };
  }

  var fails = Number(cache.get("VAULT_FAIL_COUNT") || "0") + 1;
  cache.put("VAULT_FAIL_COUNT", String(fails), 900);
  if (fails >= VAULT_MAX_ATTEMPTS) {
    var durationMs = (fails >= 10) ? VAULT_LOCKOUT_LONG_MS : VAULT_LOCKOUT_SHORT_MS;
    cache.put("VAULT_LOCKOUT_UNTIL", String(now + durationMs), Math.ceil(durationMs / 1000) + 5);
    var sec = Math.ceil(durationMs / 1000);
    return {
      ok: false,
      locked: true,
      retryAfterSec: sec,
      message: "Too many failed attempts • Locked for " + sec + "s"
    };
  }

  var left = VAULT_MAX_ATTEMPTS - fails;
  return {
    ok: false,
    locked: false,
    attemptsLeft: left,
    message: "Incorrect PIN • " + left + " attempt" + (left === 1 ? "" : "s") + " left"
  };
}

function validateSessionToken_(token) {
  if (!token || typeof token !== "string" || token.length < 32) return false;
  var cache = CacheService.getScriptCache();
  var raw = cache.get("VT_" + token);
  if (!raw) return false;
  try {
    var parsed = JSON.parse(raw);
    var cfg = getVaultConfig_();
    return Boolean(parsed && parsed.epoch === cfg.epoch);
  } catch (e) {
    return false;
  }
}

function authErrorResponse_() {
  return { authError: true, message: "Session expired • Please enter PIN to unlock" };
}

function logoutVault(token) {
  if (token && typeof token === "string") {
    try { CacheService.getScriptCache().remove("VT_" + token); } catch (e) {}
  }
  return { ok: true };
}

function sanitizeSheetText_(val, maxLen) {
  var s = String(val === null || val === undefined ? "" : val).trim();
  if (maxLen && s.length > maxLen) s = s.substring(0, maxLen);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function parseIsoDateParts_(val) {
  if (val instanceof Date) {
    var iso = Utilities.formatDate(val, Session.getScriptTimeZone(), "yyyy-MM-dd");
    var dp = iso.split("-");
    return { year: Number(dp[0]), month: Number(dp[1]), day: Number(dp[2]), iso: iso.substring(0, 7) + "-01", ym: iso.substring(0, 7) };
  }
  var m = String(val || "").trim().match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
  if (m) {
    return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3] || "1"), iso: m[1] + "-" + m[2] + "-01", ym: m[1] + "-" + m[2] };
  }
  var d = new Date(val);
  if (isNaN(d.getTime())) return null;
  var iso2 = Utilities.formatDate(d, Session.getScriptTimeZone(), "yyyy-MM-dd");
  var dp2 = iso2.split("-");
  return { year: Number(dp2[0]), month: Number(dp2[1]), day: Number(dp2[2]), iso: iso2.substring(0, 7) + "-01", ym: iso2.substring(0, 7) };
}

function validateRecordPayload_(p) {
  if (!p || typeof p !== "object") throw new Error("Invalid record payload.");
  var monthStr = String(p.month || "").trim();
  if (!/^\d{4}-(0[1-9]|1[0-2])-01$/.test(monthStr)) {
    throw new Error("Invalid month format (expected YYYY-MM-01).");
  }
  var fields = ["hdfc_sav", "hdfc_dep", "sbi_sav", "sbi_dep", "sbi_ppf", "epf", "mf", "gold", "silver"];
  var clean = { month: monthStr, notes: sanitizeSheetText_(p.notes || "", 2000) };
  for (var i = 0; i < fields.length; i++) {
    var k = fields[i];
    var n = Number(p[k]);
    if (!isFinite(n) || n < 0) {
      throw new Error("Invalid numeric value for " + k + ".");
    }
    clean[k] = Number(n.toFixed(2));
  }
  clean.cc_bill_provided = Boolean(p.cc_bill_provided);
  var rawCcStr = String(p.cc_bill === undefined || p.cc_bill === null ? "" : p.cc_bill).replace(/[,₹\s]/g, "");
  var rawCc = rawCcStr === "" ? 0 : Number(rawCcStr);
  clean.cc_bill = (isFinite(rawCc) && rawCc >= 0) ? Math.round(rawCc) : 0;
  clean.cc_paid = p.cc_paid !== false;
  clean.cc_funded_from = p.cc_funded_from === "sbi_sav" ? "sbi_sav" : "hdfc_sav";
  clean.cc_card_name = sanitizeSheetText_(p.cc_card_name || "Credit Card", 100);
  clean.cc_already_deducted = Boolean(p.cc_already_deducted);
  return clean;
}


/**
 * WEB APP ENTRYPOINT (Uses Modular HTML Templates)
 */
function doGet(e) {
  var template = HtmlService.createTemplateFromFile("Index");
  return template.evaluate()
    .setTitle("Insight — Personal Wealth & Portfolio Analytics")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag("viewport", "width=device-width, initial-scale=1.0, viewport-fit=cover");
}

/**
 * Helper to include modular HTML files (Styles.html, Scripts.html) into Index.html
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * GET OR SAVE CUSTOM MILESTONES IN CLOUD PROPERTIES
 */
function getMilestones_() {
  try {
    var props = PropertiesService.getScriptProperties();
    var raw = props.getProperty("USER_MILESTONES_V1");
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return DEFAULT_MILESTONES;
}

function getMilestones(token) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  return getMilestones_();
}

function saveMilestones(milestonesList, token) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  if (!Array.isArray(milestonesList)) throw new Error("Invalid milestones list.");
  if (milestonesList.length > 50) throw new Error("Too many milestones (max 50).");

  var clean = [];
  for (var i = 0; i < milestonesList.length; i++) {
    var m = milestonesList[i];
    if (!m || typeof m !== "object") continue;
    var title = String(m.title || "").trim().substring(0, 120);
    var cat = String(m.category || "net_worth");
    var target = Number(m.target);
    if (!title || !ALLOWED_MILESTONE_CATS[cat] || !isFinite(target) || target <= 0) continue;
    clean.push({
      id: String(m.id || ("ms-" + Date.now() + "-" + i)).replace(/[^a-zA-Z0-9_-]/g, "").substring(0, 48),
      title: title,
      category: cat,
      target: Number(target.toFixed(2))
    });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    PropertiesService.getScriptProperties().setProperty("USER_MILESTONES_V1", JSON.stringify(clean));
    return { ok: true, milestones: clean };
  } finally {
    lock.releaseLock();
  }
}

/**
 * GET OR SAVE LOANS & CREDIT CARDS IN CLOUD SCRIPT PROPERTIES (Zero PII)
 */
function getLoans_() {
  try {
    var raw = PropertiesService.getScriptProperties().getProperty("USER_LOANS_V1");
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_LOANS_SEED));
}

function readCcBillsFromSheet_(ss) {
  var out = {};
  try {
    if (!ss) return out;
    var sh = ss.getSheetByName("CC_Bills");
    if (!sh) return out;
    var lastRow = sh.getLastRow();
    if (lastRow < 2) return out;
    var vals = sh.getRange(2, 1, lastRow - 1, 6).getValues();
    for (var i = 0; i < vals.length; i++) {
      var row = vals[i];
      var mRaw = row[0];
      var ym = "";
      if (typeof mRaw === "string" && /^\d{4}-(0[1-9]|1[0-2])/.test(mRaw.trim())) {
        ym = mRaw.trim().substring(0, 7);
      } else {
        var dp = parseIsoDateParts_(mRaw);
        if (dp && dp.ym) ym = dp.ym;
      }
      if (!ym) continue;
      var amt = Number(String(row[2] === undefined || row[2] === null ? "" : row[2]).replace(/[,₹\s]/g, ""));
      if (!isFinite(amt) || amt <= 0) continue;
      var statusStr = String(row[3] || "");
      var acctStr = String(row[4] || "");
      out[ym] = {
        amount: Math.round(amt),
        paid: !/deduct|unpaid|not paid/i.test(statusStr),
        fundedFrom: /sbi/i.test(acctStr) ? "sbi_sav" : "hdfc_sav",
        cardName: sanitizeSheetText_(row[1] || "Credit Card", 100),
        updatedAt: String(row[5] || "")
      };
    }
  } catch (e) {
    Logger.log("Notice: readCcBillsFromSheet_: " + e);
  }
  return out;
}

function syncCcBillsSheet_(ss, ccBills) {
  if (!ss) return;
  var sh = ss.getSheetByName("CC_Bills");
  if (!sh) {
    sh = ss.insertSheet("CC_Bills");
  }
  var headers = [["Month", "Card", "Bill Amount (₹)", "Status", "Funding Account", "Updated At"]];
  sh.getRange(1, 1, 1, 6).setValues(headers)
    .setBackground("#0F172A")
    .setFontColor("#38BDF8")
    .setFontWeight("bold")
    .setFontFamily("Google Sans")
    .setFontSize(10)
    .setHorizontalAlignment("center");
  try { sh.setFrozenRows(1); } catch (e) {}
  try { sh.setRowHeight(1, 28); } catch (e) {}
  try {
    sh.setColumnWidth(1, 100);
    sh.setColumnWidth(2, 230);
    sh.setColumnWidth(3, 140);
    sh.setColumnWidth(4, 175);
    sh.setColumnWidth(5, 140);
    sh.setColumnWidth(6, 150);
  } catch (e) {}

  var keys = [];
  for (var ym in (ccBills || {})) {
    if (ccBills.hasOwnProperty(ym) && /^\d{4}-(0[1-9]|1[0-2])$/.test(ym) && ccBills[ym] && Number(ccBills[ym].amount) > 0) {
      keys.push(ym);
    }
  }
  keys.sort();

  var oldLastRow = sh.getLastRow();
  if (oldLastRow >= 2) {
    try { sh.getRange(2, 1, oldLastRow - 1, 6).clearContent(); } catch (e) {}
  }
  if (!keys.length) return;

  var nowStamp = "";
  try { nowStamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm"); } catch (e) { nowStamp = new Date().toISOString().slice(0, 16).replace("T", " "); }

  var rows = [];
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    var b = ccBills[k];
    var isPaid = b.paid !== false;
    rows.push([
      k,
      sanitizeSheetText_(b.cardName || "Credit Card", 100),
      Math.round(Number(b.amount) || 0),
      isPaid ? "Already Paid" : "Deducted from Savings",
      b.fundedFrom === "sbi_sav" ? "SBI Savings" : "HDFC Savings",
      b.updatedAt || nowStamp
    ]);
  }
  sh.getRange(2, 1, rows.length, 6).setValues(rows);
  for (var rIdx = 0; rIdx < rows.length; rIdx++) {
    var rr = rIdx + 2;
    var bg = (rr % 2 === 0) ? "#0F172A" : "#141E33";
    var rowPaid = rows[rIdx][3] === "Already Paid";
    try {
      sh.getRange(rr, 1, 1, 6).setBackground(bg).setFontFamily("Google Sans").setFontSize(9).setFontColor("#CBD5E1");
      sh.getRange(rr, 1).setNumberFormat("@").setHorizontalAlignment("center").setFontWeight("bold");
      sh.getRange(rr, 2).setHorizontalAlignment("left");
      sh.getRange(rr, 3).setNumberFormat('[$\\u20B9]#,##0').setHorizontalAlignment("right").setFontWeight("bold").setFontColor("#38BDF8");
      sh.getRange(rr, 4).setHorizontalAlignment("center").setFontWeight("bold").setFontColor(rowPaid ? "#34D399" : "#FBBF24");
      sh.getRange(rr, 5).setHorizontalAlignment("center");
      sh.getRange(rr, 6).setNumberFormat("@").setHorizontalAlignment("center").setFontColor("#94A3B8");
      sh.setRowHeight(rr, 25);
    } catch (e) {}
  }
}

function getCcBills_(optSs) {
  var clean = {};
  var hasAny = false;
  try {
    var raw = PropertiesService.getScriptProperties().getProperty("USER_CC_BILLS_V1");
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        for (var ym in parsed) {
          if (parsed.hasOwnProperty(ym) && /^\d{4}-(0[1-9]|1[0-2])$/.test(ym) && parsed[ym]) {
            var amt = Number(parsed[ym].amount);
            if (isFinite(amt) && amt > 0) {
              clean[ym] = {
                amount: Math.round(amt),
                paid: parsed[ym].paid !== false,
                fundedFrom: parsed[ym].fundedFrom === "sbi_sav" ? "sbi_sav" : "hdfc_sav",
                cardName: sanitizeSheetText_(parsed[ym].cardName || "Credit Card", 100),
                updatedAt: String(parsed[ym].updatedAt || "")
              };
              hasAny = true;
            }
          }
        }
      }
    }
  } catch (e) {}
  if (!hasAny) {
    try {
      var ssFallback = optSs || SpreadsheetApp.getActiveSpreadsheet();
      var fromSheet = readCcBillsFromSheet_(ssFallback);
      if (Object.keys(fromSheet).length > 0) {
        try { PropertiesService.getScriptProperties().setProperty("USER_CC_BILLS_V1", JSON.stringify(fromSheet)); } catch (e) {}
        return fromSheet;
      }
    } catch (e) {}
  }
  return clean;
}

function getLoanHistory_() {
  var base = {};
  for (var k in DEFAULT_LOAN_HISTORY_SEED) {
    if (DEFAULT_LOAN_HISTORY_SEED.hasOwnProperty(k)) base[k] = DEFAULT_LOAN_HISTORY_SEED[k];
  }
  try {
    var raw = PropertiesService.getScriptProperties().getProperty("USER_LOANS_HISTORY_V1");
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        for (var pk in parsed) {
          if (parsed.hasOwnProperty(pk) && /^\d{4}-(0[1-9]|1[0-2])$/.test(pk)) {
            var v = Number(parsed[pk]);
            if (isFinite(v) && v >= 0) base[pk] = Math.round(v);
          }
        }
      }
    }
  } catch (e) {}
  return base;
}

function sanitizeLoansList_(list) {
  if (!Array.isArray(list)) throw new Error("Invalid loans list.");
  if (list.length > 30) throw new Error("Too many loans/cards (max 30).");
  var clean = [];
  for (var i = 0; i < list.length; i++) {
    var l = list[i];
    if (!l || typeof l !== "object") continue;
    var type = ALLOWED_LOAN_TYPES[l.type] ? l.type : "car";
    var id = String(l.id || ("ln-" + Date.now() + "-" + i)).replace(/[^a-zA-Z0-9_-]/g, "").substring(0, 48);
    var name = String(l.name || "").trim().substring(0, 100) || (type === "credit_card" ? "Credit Card" : "Loan");
    var bal = Number(l.balance);
    if (!isFinite(bal) || bal < 0) bal = 0;
    if (type === "credit_card") {
      clean.push({
        id: id,
        name: name,
        type: "credit_card",
        rateType: "Paid in Full",
        originalAmount: 0,
        balance: Math.round(bal),
        isLtf: Boolean(l.isLtf),
        fundedFrom: l.fundedFrom === "sbi_sav" ? "sbi_sav" : "hdfc_sav",
        startLabel: String(l.startLabel || "From Dec 2026").trim().substring(0, 40),
        revolvingApr: Math.max(0, Math.min(80, Number(l.revolvingApr) || 43.2)),
        paidInFull: true,
        rate: 0,
        emi: 0
      });
    } else {
      var orig = Number(l.originalAmount);
      if (!isFinite(orig) || orig < bal) orig = bal;
      var rate = Number(l.rate);
      if (!isFinite(rate) || rate < 0 || rate > 60) rate = 0;
      var totalMos = Math.max(1, Math.min(480, Math.round(Number(l.totalMonths) || 36)));
      var doneMos = Math.max(0, Math.min(totalMos, Math.round(Number(l.monthsCompleted) || 0)));
      var emi = Math.max(0, Math.round(Number(l.emi) || 0));
      if (bal <= 0) emi = 0;
      var sDate = /^\d{4}-\d{2}-\d{2}$/.test(String(l.startDate || "")) ? String(l.startDate) : "";
      clean.push({
        id: id,
        name: name,
        type: type,
        rateType: l.rateType === "Floating" ? "Floating" : "Fixed",
        originalAmount: Math.round(orig),
        balance: Math.round(bal),
        rate: Number(rate.toFixed(3)),
        totalMonths: totalMos,
        monthsCompleted: doneMos,
        emi: emi,
        fundedFrom: l.fundedFrom === "hdfc_sav" ? "hdfc_sav" : "sbi_sav",
        startDate: sDate,
        startLabel: String(l.startLabel || sDate || "").trim().substring(0, 40),
        partPrepayPenaltyPct: Math.max(0, Math.min(25, Number(l.partPrepayPenaltyPct) || 0)),
        foreclosurePenaltyPct: Math.max(0, Math.min(25, Number(l.foreclosurePenaltyPct) || 0)),
        foreclosureFreeAfterMonth: Math.max(0, Math.min(480, Math.round(Number(l.foreclosureFreeAfterMonth) || 0))),
        closed: bal <= 0
      });
    }
  }
  return clean;
}

function computeLoanSummary_(loans) {
  var loanDebt = 0, cardDebt = 0, orig = 0, emi = 0, intNow = 0, wRate = 0, active = 0;
  for (var i = 0; i < loans.length; i++) {
    var l = loans[i];
    if (l.balance > 0) active++;
    if (l.type === "credit_card") {
      cardDebt += (Number(l.balance) || 0);
    } else {
      var b = Number(l.balance) || 0;
      loanDebt += b;
      orig += (Number(l.originalAmount) || 0);
      if (b > 0) emi += (Number(l.emi) || 0);
      intNow += b * ((Number(l.rate) || 0) / 1200);
      wRate += b * (Number(l.rate) || 0);
    }
  }
  var debt = loanDebt + cardDebt;
  var apr = loanDebt > 0 ? Number((wRate / loanDebt).toFixed(2)) : 0;
  var prinNow = Math.max(0, emi - intNow);
  var paidPct = orig > 0 ? Math.max(0, Math.min(100, ((orig - loanDebt) / orig) * 100)) : 100;
  return {
    debt: Math.round(debt),
    loanDebt: Math.round(loanDebt),
    cardDebt: Math.round(cardDebt),
    orig: Math.round(orig),
    emi: Math.round(emi),
    intNow: Math.round(intNow),
    prinNow: Math.round(prinNow),
    apr: apr,
    paidPct: Number(paidPct.toFixed(1)),
    active: active
  };
}

function getLoans(token) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  return { loans: getLoans_(), loanHistory: getLoanHistory_() };
}

function saveLoans(loansList, token, optYm) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  var clean = sanitizeLoansList_(loansList);
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var props = PropertiesService.getScriptProperties();
    props.setProperty("USER_LOANS_V1", JSON.stringify(clean));
    if (optYm && /^\d{4}-(0[1-9]|1[0-2])$/.test(String(optYm))) {
      var hist = getLoanHistory_();
      var ls = computeLoanSummary_(clean);
      hist[String(optYm)] = ls.loanDebt;
      props.setProperty("USER_LOANS_HISTORY_V1", JSON.stringify(hist));
    }
    return buildPortfolioData_();
  } finally {
    lock.releaseLock();
  }
}

function recordLoanPrepayment(payload, token) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  if (!payload || typeof payload !== "object") throw new Error("Invalid prepayment payload.");
  var loanId = String(payload.loanId || "").trim();
  var amount = Number(payload.amount);
  var fee = Math.max(0, Number(payload.fee) || 0);
  var isPreclose = Boolean(payload.isPreclose);
  var deductFromSbi = Boolean(payload.deductFromSbi);
  var ym = /^\d{4}-(0[1-9]|1[0-2])$/.test(String(payload.ym || "")) ? String(payload.ym) : Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM");
  if (!loanId || (!isPreclose && (!isFinite(amount) || amount <= 0))) {
    throw new Error("Invalid loan ID or payment amount.");
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var loans = getLoans_();
    var target = null;
    for (var i = 0; i < loans.length; i++) {
      if (loans[i].id === loanId && loans[i].type !== "credit_card") { target = loans[i]; break; }
    }
    if (!target) throw new Error("Loan not found.");
    var applied = isPreclose ? target.balance : Math.min(target.balance, Math.round(amount));
    var totalOut = Math.round(applied + fee);
    target.balance = Math.max(0, Math.round(target.balance - applied));
    if (target.balance <= 0) { target.balance = 0; target.emi = 0; target.closed = true; }

    var props = PropertiesService.getScriptProperties();
    props.setProperty("USER_LOANS_V1", JSON.stringify(loans));
    var hist = getLoanHistory_();
    hist[ym] = computeLoanSummary_(loans).loanDebt;
    props.setProperty("USER_LOANS_HISTORY_V1", JSON.stringify(hist));

    if (deductFromSbi && totalOut > 0) {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sheet = ss.getSheetByName("Portfolio_Data");
      if (sheet && sheet.getLastRow() >= 2) {
        var lastRow = sheet.getLastRow();
        var dates = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
        var targetRow = -1;
        for (var rIdx = 0; rIdx < dates.length; rIdx++) {
          var dp = parseIsoDateParts_(dates[rIdx][0]);
          if (dp && dp.ym === ym) { targetRow = rIdx + 2; break; }
        }
        if (targetRow === -1) targetRow = lastRow;
        var curSbi = Number(sheet.getRange(targetRow, 4).getValue()) || 0;
        sheet.getRange(targetRow, 4).setValue(Math.max(0, Number((curSbi - totalOut).toFixed(2))));
        SpreadsheetApp.flush();
      }
    }
    return buildPortfolioData_();
  } finally {
    lock.releaseLock();
  }
}

/**
 * FETCHES COMPLETE PORTFOLIO DATA, YEARLY SUMMARIES, AND MARKET REACTION DATA
 */
function getInitialData(token) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  return buildPortfolioData_();
}

function buildPortfolioData_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Portfolio_Data");

  if (!sheet || sheet.getLastRow() < 2) {
    sheet = setupStorageSheet();
  }

  var lastRow = sheet.getLastRow();
  var rows = sheet.getRange(2, 1, lastRow - 1, 15).getValues();

  var records = [];
  var labels = [];
  var netWorthArr = [];
  var debtArr = [];
  var trueNetArr = [];
  var marketArr = [];
  var bankArr = [];
  var epfArr = [];
  var mfArr = [];
  var goldArr = [];
  var silverArr = [];
  var bullionArr = [];
  var monthlyChangeArr = [];
  var monthlyChangePctArr = [];

  var loans = getLoans_();
  var loanHistory = getLoanHistory_();
  var loanSummary = computeLoanSummary_(loans);
  var histKeys = Object.keys(loanHistory).sort();
  var latestHistYm = histKeys.length ? histKeys[histKeys.length - 1] : "2026-12";

  var niftyRaw = [];
  var goldBenchRaw = [];
  var silverBenchRaw = [];

  var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var lastKnownBench = { nifty: 22650, gold: 148200, silver: 212800 };

  // Read hybrid market benchmarks from Google Sheet (Market_Benchmarks tab)
  var benchmarksMap = getMarketBenchmarksMap(ss);

  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    var dtVal = r[0];
    if (!dtVal) continue;

    var dp = parseIsoDateParts_(dtVal);
    if (!dp) continue;
    var dIso = dp.iso;
    var ymKey = dp.ym;
    var yearStr = String(dp.year);
    var label = monthNames[dp.month - 1] + " '" + yearStr.substring(2);

    var hdfc_sav = Number(r[1]) || 0;
    var hdfc_dep = Number(r[2]) || 0;
    var sbi_sav = Number(r[3]) || 0;
    var sbi_dep = Number(r[4]) || 0;
    var sbi_ppf = Number(r[5]) || 0;
    var total_bank = Number(r[6]) || (hdfc_sav + hdfc_dep + sbi_sav + sbi_dep + sbi_ppf);

    var epf = Number(r[7]) || 0;

    var mf = Number(r[8]) || 0;
    var gold = Number(r[9]) || 0;
    var silver = Number(r[10]) || 0;
    var total_market = Number(r[11]) || (mf + gold + silver);

    var net_worth = Number(r[12]) || (total_bank + epf + total_market);
    var prevRec = (records.length > 0) ? records[records.length - 1] : null;
    var prevNw = prevRec ? prevRec.net_worth : 0;
    var monthlyChange = prevRec ? (net_worth - prevNw) : 0;
    var monthlyChangePct = (prevNw > 0) ? Number(((monthlyChange / prevNw) * 100).toFixed(2)) : 0;
    var notes = String(r[14] || "");

    var prevMarket = prevRec ? prevRec.total_market : 0;
    var marketChange = prevRec ? (total_market - prevMarket) : 0;
    var marketChangePct = (prevMarket > 0) ? Number(((marketChange / prevMarket) * 100).toFixed(2)) : 0;

    var prevBank = prevRec ? prevRec.total_bank : 0;
    var bankChange = prevRec ? (total_bank - prevBank) : 0;
    var bankChangePct = (prevBank > 0) ? Number(((bankChange / prevBank) * 100).toFixed(2)) : 0;

    var prevEpf = prevRec ? prevRec.epf : 0;
    var epfChange = prevRec ? (epf - prevEpf) : 0;
    var epfChangePct = (prevEpf > 0) ? Number(((epfChange / prevEpf) * 100).toFixed(2)) : 0;

    var recDebt = 0;
    if (loanHistory.hasOwnProperty(ymKey)) {
      recDebt = Math.round(Number(loanHistory[ymKey]) || 0);
    } else if (ymKey > latestHistYm) {
      recDebt = loanSummary.loanDebt;
    }
    if (ymKey >= "2026-12" && loanSummary.cardDebt > 0 && ymKey === latestHistYm) {
      recDebt += loanSummary.cardDebt;
    }
    var recTrueNet = Number((net_worth - recDebt).toFixed(2));

    var rec = {
      monthIso: dIso,
      year: yearStr,
      label: label,
      hdfc_sav: hdfc_sav,
      hdfc_dep: hdfc_dep,
      sbi_sav: sbi_sav,
      sbi_dep: sbi_dep,
      sbi_ppf: sbi_ppf,
      total_bank: total_bank,
      bankChange: bankChange,
      bankChangePct: bankChangePct,
      epf: epf,
      epfChange: epfChange,
      epfChangePct: epfChangePct,
      mf: mf,
      gold: gold,
      silver: silver,
      total_market: total_market,
      marketChange: marketChange,
      marketChangePct: marketChangePct,
      net_worth: net_worth,
      debt: recDebt,
      trueNet: recTrueNet,
      monthlyChange: monthlyChange,
      monthlyChangePct: monthlyChangePct,
      notes: notes
    };
    records.push(rec);

    labels.push(label);
    netWorthArr.push(net_worth);
    debtArr.push(recDebt);
    trueNetArr.push(recTrueNet);
    marketArr.push(total_market);
    bankArr.push(total_bank);
    epfArr.push(epf);
    mfArr.push(mf);
    goldArr.push(gold);
    silverArr.push(silver);
    bullionArr.push(Number((gold + silver).toFixed(2)));
    monthlyChangeArr.push(monthlyChange);
    monthlyChangePctArr.push(monthlyChangePct);

    var bench = benchmarksMap[ymKey] || lastKnownBench;
    lastKnownBench = bench;
    niftyRaw.push(bench.nifty);
    goldBenchRaw.push(bench.gold);
    silverBenchRaw.push(bench.silver);
  }



  // If latest recorded month is missing from Market_Benchmarks, auto-fetch and update benchmarks
  if (records.length > 0) {
    var lastRec = records[records.length - 1];
    var lastYmKey = lastRec.monthIso.substring(0, 7);
    if (!benchmarksMap[lastYmKey]) {
      try {
        var autoBench = ensureBenchmarkForMonth(ss, lastYmKey, false);
        if (autoBench && autoBench.nifty > 0) {
          niftyRaw[niftyRaw.length - 1] = autoBench.nifty;
          goldBenchRaw[goldBenchRaw.length - 1] = autoBench.gold;
          silverBenchRaw[silverBenchRaw.length - 1] = autoBench.silver;
          benchmarksMap[lastYmKey] = autoBench;
        }
      } catch(e) {}
    }
  }

  var repoRaw = [];
  for (var bIdx = 0; bIdx < records.length; bIdx++) {
    var rYmKey = records[bIdx].monthIso.substring(0, 7);
    var bm = benchmarksMap[rYmKey] || MARKET_BENCHMARKS[rYmKey];
    var rRate = (bm && bm.repo != null) ? Number(bm.repo) : 5.50;
    repoRaw.push(rRate);
  }

  var reactionData = {
    labels: labels,
    mfRaw: mfArr,
    goldHoldingRaw: goldArr,
    silverHoldingRaw: silverArr,
    bankRaw: bankArr,
    repoRaw: repoRaw,
    niftyRaw: niftyRaw,
    goldBenchRaw: goldBenchRaw,
    silverBenchRaw: silverBenchRaw
  };

  // Build Year-Wise Summary Data with Deep Metrics
  var yearlyMap = {};
  records.forEach(function(r, idx) {
    var y = r.year;
    if (!yearlyMap[y]) {
      var startWealthVal = idx > 0 ? records[idx - 1].net_worth : r.net_worth;
      var startBankVal = idx > 0 ? records[idx - 1].total_bank : r.total_bank;
      var startEpfVal = idx > 0 ? records[idx - 1].epf : r.epf;
      var startMarketVal = idx > 0 ? records[idx - 1].total_market : r.total_market;

      yearlyMap[y] = {
        year: y,
        monthsLogged: 0,
        startWealth: startWealthVal,
        startBank: startBankVal,
        startEpf: startEpfVal,
        startMarket: startMarketVal,
        closingWealth: r.net_worth,
        closingDebt: r.debt,
        closingTrueNet: r.trueNet,
        closingBank: r.total_bank,
        closingEpf: r.epf,
        closingMarket: r.total_market,
        closingMf: r.mf,
        closingGold: r.gold,
        closingSilver: r.silver,
        totalAdded: 0,
        bestMonthLabel: r.label,
        bestMonthGain: r.monthlyChange,
        bestMonthPct: r.monthlyChangePct,
        worstMonthLabel: r.label,
        worstMonthGain: r.monthlyChange,
        worstMonthPct: r.monthlyChangePct,
        monthlyRecords: []
      };
    }
    var ym = yearlyMap[y];
    ym.monthsLogged += 1;
    ym.closingWealth = r.net_worth;
    ym.closingDebt = r.debt;
    ym.closingTrueNet = r.trueNet;
    ym.closingBank = r.total_bank;
    ym.closingEpf = r.epf;
    ym.closingMarket = r.total_market;
    ym.closingMf = r.mf;
    ym.closingGold = r.gold;
    ym.closingSilver = r.silver;
    ym.totalAdded += r.monthlyChange;
    if (r.monthlyChange >= ym.bestMonthGain) {
      ym.bestMonthGain = r.monthlyChange;
      ym.bestMonthPct = r.monthlyChangePct;
      ym.bestMonthLabel = r.label;
    }

    ym.monthlyRecords.push(r);
  });

  var yearlySummary = Object.keys(yearlyMap).sort().map(function(y) {
    var item = yearlyMap[y];
    item.avgMonthlyAdded = item.monthsLogged > 0 ? Math.round(item.totalAdded / item.monthsLogged) : 0;
    item.growthPct = item.startWealth > 0 ? Number(((item.totalAdded / item.startWealth) * 100).toFixed(2)) : 0;
    item.bankAdded = item.closingBank - item.startBank;
    item.bankGrowthPct = item.startBank > 0 ? Number(((item.bankAdded / item.startBank) * 100).toFixed(2)) : 0;
    item.epfAdded = item.closingEpf - item.startEpf;
    item.epfGrowthPct = item.startEpf > 0 ? Number(((item.epfAdded / item.startEpf) * 100).toFixed(2)) : 0;
    item.marketAdded = item.closingMarket - item.startMarket;
    item.marketGrowthPct = item.startMarket > 0 ? Number(((item.marketAdded / item.startMarket) * 100).toFixed(2)) : 0;
    return item;
  });

  var latest = records.length > 0 ? records[records.length - 1] : null;

  var nw = latest ? latest.net_worth : 0;
  var mw = latest ? latest.total_market : 0;
  var bb = latest ? latest.total_bank : 0;
  var epfVal = latest ? latest.epf : 0;
  var mChange = latest ? latest.monthlyChange : 0;

  var prevNw = nw - mChange;
  var mChangePct = prevNw > 0 ? Number(((mChange / prevNw) * 100).toFixed(2)) : 0;

  // YTD (Year-to-Date): From end of previous calendar year to latest month
  var curYearStr = latest ? latest.year : '2026';
  var priorYearRecs = records.filter(function(r) { return r.year !== curYearStr; });
  var startOfYearNw = priorYearRecs.length > 0 ? priorYearRecs[priorYearRecs.length - 1].net_worth : (records[0] ? records[0].net_worth : nw);
  var ytdAdded = nw - startOfYearNw;
  var ytdPct = startOfYearNw > 0 ? Number(((ytdAdded / startOfYearNw) * 100).toFixed(2)) : 0;

  // YoY (1-Year Trailing): match exact same month 1 year prior
  var yoyTargetIso = "";
  if (latest) {
    var lParts = latest.monthIso.split("-");
    yoyTargetIso = (Number(lParts[0]) - 1) + "-" + lParts[1] + "-01";
  }
  var yoyRec = null;
  for (var yIdx = records.length - 1; yIdx >= 0; yIdx--) {
    if (records[yIdx].monthIso === yoyTargetIso) { yoyRec = records[yIdx]; break; }
  }
  if (!yoyRec && records.length >= 13) yoyRec = records[records.length - 13];
  var yoyNw = yoyRec ? yoyRec.net_worth : startOfYearNw;
  var yoyAdded = nw - yoyNw;
  var yoyPct = yoyNw > 0 ? Number(((yoyAdded / yoyNw) * 100).toFixed(2)) : 0;

  // Calculate average monthly wealth addition over last 6 months for simulator defaults
  var recentCount = Math.min(6, records.length);
  var recentSum = 0;
  for (var k = records.length - recentCount; k < records.length; k++) {
    if (k >= 0) recentSum += records[k].monthlyChange;
  }
  var avgRecentMonthly = recentCount > 0 ? Math.round(recentSum / recentCount) : 65000;

  var ccBills = getCcBills_(ss);
  try {
    if (!ss.getSheetByName("CC_Bills") && Object.keys(ccBills).length > 0) {
      syncCcBillsSheet_(ss, ccBills);
    }
  } catch (ccMigErr) {
    Logger.log("Notice: CC_Bills sheet auto-sync: " + ccMigErr);
  }

  return {
    records: records,
    latest: latest,
    yearlySummary: yearlySummary,
    milestones: getMilestones_(),
    loans: loans,
    loanHistory: loanHistory,
    loanSummary: loanSummary,
    ccBills: ccBills,
    summary: {
      netWorth: nw,
      trueNet: Number((nw - loanSummary.debt).toFixed(2)),
      debt: loanSummary.debt,
      marketWealth: mw,
      bankBalance: bb,
      epf: epfVal,
      monthlyChange: mChange,
      monthlyChangePct: mChangePct,
      marketChange: latest ? latest.marketChange : 0,
      marketChangePct: latest ? latest.marketChangePct : 0,
      bankChange: latest ? latest.bankChange : 0,
      bankChangePct: latest ? latest.bankChangePct : 0,
      epfChange: latest ? latest.epfChange : 0,
      epfChangePct: latest ? latest.epfChangePct : 0,
      ytdAdded: ytdAdded,
      ytdPct: ytdPct,
      yoyAdded: yoyAdded,
      yoyPct: yoyPct,
      currentYear: curYearStr,
      marketShare: nw > 0 ? ((mw / nw) * 100).toFixed(1) + "%" : "0.0%",
      bankShare: nw > 0 ? ((bb / nw) * 100).toFixed(1) + "%" : "0.0%",
      epfShare: nw > 0 ? ((epfVal / nw) * 100).toFixed(1) + "%" : "0.0%",
      avgRecentMonthly: avgRecentMonthly
    },
    chartData: {
      labels: labels,
      netWorth: netWorthArr,
      debt: debtArr,
      trueNet: trueNetArr,
      market: marketArr,
      bank: bankArr,
      epf: epfArr,
      mf: mfArr,
      gold: goldArr,
      silver: silverArr,
      bullion: bullionArr,
      monthlyChange: monthlyChangeArr,
      monthlyChangePct: monthlyChangePctArr,
      reaction: reactionData
    }
  };
}

/**
 * SAVES A NEW OR EDITED MONTHLY ENTRY TO GOOGLE SHEETS
 */
function saveRecord(p, token) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  var clean = validateRecordPayload_(p);
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Portfolio_Data");
    if (!sheet) {
      sheet = setupStorageSheet();
    }

    var lastRow = sheet.getLastRow();
    var targetRow = lastRow + 1;

    if (lastRow >= 2) {
      var dates = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (var i = 0; i < dates.length; i++) {
        var dp = parseIsoDateParts_(dates[i][0]);
        if (dp && dp.iso === clean.month) {
          targetRow = i + 2;
          break;
        }
      }
    }

    var rowVals = [[
      clean.month,
      clean.hdfc_sav,
      clean.hdfc_dep,
      clean.sbi_sav,
      clean.sbi_dep,
      clean.sbi_ppf,
      "=SUM(B" + targetRow + ":F" + targetRow + ")",
      clean.epf,
      clean.mf,
      clean.gold,
      clean.silver,
      "=SUM(I" + targetRow + ":K" + targetRow + ")",
      "=G" + targetRow + "+H" + targetRow + "+L" + targetRow,
      targetRow > 2 ? ("=M" + targetRow + "-M" + (targetRow - 1)) : 0,
      clean.notes
    ]];
    sheet.getRange(targetRow, 1, 1, 15).setValues(rowVals);
    formatStorageRow(sheet, targetRow);

    if (sheet.getLastRow() >= 3) {
      sheet.getRange(2, 1, sheet.getLastRow() - 1, 15).sort({ column: 1, ascending: true });
      recalculateAllChangeFormulas(sheet);
    }

    try {
      ensureBenchmarkForMonth(ss, clean.month.substring(0, 7), false);
    } catch (benchErr) {
      Logger.log("Notice: Market benchmark sync: " + benchErr);
    }

    // Persist monthly Credit Card bill log to BOTH Script Property AND visible CC_Bills Google Sheet tab
    if (clean.cc_bill_provided) {
      try {
        var ccYm = clean.month.substring(0, 7);
        var ccBills = getCcBills_(ss);
        var nowStamp = "";
        try { nowStamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm"); } catch (e) { nowStamp = new Date().toISOString().slice(0, 16).replace("T", " "); }
        if (clean.cc_bill > 0) {
          var prevCc = ccBills[ccYm];
          var paidFlag = clean.cc_already_deducted && prevCc ? prevCc.paid : clean.cc_paid;
          ccBills[ccYm] = {
            amount: clean.cc_bill,
            paid: paidFlag,
            fundedFrom: clean.cc_funded_from,
            cardName: clean.cc_card_name,
            updatedAt: nowStamp
          };
        } else {
          delete ccBills[ccYm];
        }
        PropertiesService.getScriptProperties().setProperty("USER_CC_BILLS_V1", JSON.stringify(ccBills));
        syncCcBillsSheet_(ss, ccBills);
      } catch (ccErr) {
        Logger.log("Notice: CC bill log save: " + ccErr);
      }
    }

    // Track closing debt snapshot for newly logged months (>= 2026-12) without overwriting historical statement months
    try {
      var ymSave = clean.month.substring(0, 7);
      var lHist = getLoanHistory_();
      if (ymSave >= "2026-12" && !lHist.hasOwnProperty(ymSave)) {
        lHist[ymSave] = computeLoanSummary_(getLoans_()).loanDebt;
        PropertiesService.getScriptProperties().setProperty("USER_LOANS_HISTORY_V1", JSON.stringify(lHist));
      }
    } catch (lhErr) {}

    SpreadsheetApp.flush();
    return buildPortfolioData_();
  } finally {
    lock.releaseLock();
  }
}

/**
 * DELETES A MONTHLY ENTRY FROM GOOGLE SHEETS
 */
function deleteRecord(monthIso, token) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  var targetIso = String(monthIso || "").trim();
  if (!/^\d{4}-(0[1-9]|1[0-2])-01$/.test(targetIso)) {
    throw new Error("Invalid month identifier.");
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Portfolio_Data");
    if (!sheet) return buildPortfolioData_();

    var lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      var dates = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (var i = 0; i < dates.length; i++) {
        var dp = parseIsoDateParts_(dates[i][0]);
        if (dp && dp.iso === targetIso) {
          sheet.deleteRow(i + 2);
          break;
        }
      }
    }

    recalculateAllChangeFormulas(sheet);
    try {
      var delYm = targetIso.substring(0, 7);
      var ccAfterDel = getCcBills_(ss);
      if (ccAfterDel && ccAfterDel[delYm]) {
        delete ccAfterDel[delYm];
        PropertiesService.getScriptProperties().setProperty("USER_CC_BILLS_V1", JSON.stringify(ccAfterDel));
        syncCcBillsSheet_(ss, ccAfterDel);
      }
    } catch (ccDelErr) {
      Logger.log("Notice: CC bill delete sync: " + ccDelErr);
    }
    SpreadsheetApp.flush();
    return buildPortfolioData_();
  } finally {
    lock.releaseLock();
  }
}

function recalculateAllChangeFormulas(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    sheet.getRange(2, 14).setValue(0);
    for (var r = 3; r <= lastRow; r++) {
      sheet.getRange(r, 14).setFormula("=M" + r + "-M" + (r - 1));
      formatStorageRow(sheet, r);
    }
  }
}

function formatStorageRow(sheet, r) {
  sheet.getRange(r, 1).setNumberFormat(DATE_FORMAT).setHorizontalAlignment("center").setFontColor("#CBD5E1");
  sheet.getRange(r, 2, 1, 12).setNumberFormat(RUPEE_FORMAT).setHorizontalAlignment("right");
  sheet.getRange(r, 14).setNumberFormat(CHANGE_FORMAT).setHorizontalAlignment("right").setFontWeight("bold");
  sheet.getRange(r, 15).setNumberFormat("@").setHorizontalAlignment("left").setFontColor("#94A3B8");

  var bg = (r % 2 === 0) ? "#0F172A" : "#141E33";
  sheet.getRange(r, 1, 1, 15).setBackground(bg).setFontFamily("Google Sans").setFontSize(9);
  sheet.getRange(r, 7).setBackground("#172033").setFontWeight("bold").setFontColor("#FACC15");
  sheet.getRange(r, 8).setFontColor("#C084FC");
  sheet.getRange(r, 12).setBackground("#0F2922").setFontWeight("bold").setFontColor("#34D399");
  sheet.getRange(r, 13).setBackground("#0C2B4E").setFontWeight("bold").setFontColor("#38BDF8");
  sheet.setRowHeight(r, 26);
}

function setupStorageSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetLocale("en_IN");
  ss.setSpreadsheetTimeZone("Asia/Kolkata");

  var sheet = ss.getSheetByName("Portfolio_Data");
  if (!sheet) {
    sheet = ss.insertSheet("Portfolio_Data", 0);
  }

  try {
    sheet.getDataRange().breakApart();
  } catch (e) {}

  var headers = [
    "Month",
    "HDFC Savings",
    "HDFC Deposits (FD/RD)",
    "SBI Savings",
    "SBI Deposits (FD)",
    "SBI PPF",
    "Total Bank",
    "EPF Balance",
    "Mutual Funds",
    "Gold",
    "Silver",
    "Total Market",
    "Total Wealth",
    "Monthly Change (\u20B9)",
    "Notes"
  ];

  sheet.getRange(1, 1, 1, 15).setValues([headers]);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(1);
  sheet.getRange(1, 1, 1, 15)
    .setBackground("#0F172A")
    .setFontColor("#F8FAFC")
    .setFontFamily("Google Sans")
    .setFontSize(10)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");
  sheet.setRowHeight(1, 38);

  if (sheet.getLastRow() < 2) {
    for (var i = 0; i < HISTORICAL_DATA.length; i++) {
      var r = i + 2;
      var row = HISTORICAL_DATA[i];
      sheet.getRange(r, 1).setValue(row[0]);
      sheet.getRange(r, 2).setValue(row[1]);
      sheet.getRange(r, 3).setValue(row[2]);
      sheet.getRange(r, 4).setValue(row[3]);
      sheet.getRange(r, 5).setValue(row[4]);
      sheet.getRange(r, 6).setValue(row[5]);
      sheet.getRange(r, 7).setFormula("=SUM(B" + r + ":F" + r + ")");
      sheet.getRange(r, 8).setValue(row[6]);
      sheet.getRange(r, 9).setValue(row[7]);
      sheet.getRange(r, 10).setValue(row[8]);
      sheet.getRange(r, 11).setValue(row[9]);
      sheet.getRange(r, 12).setFormula("=SUM(I" + r + ":K" + r + ")");
      sheet.getRange(r, 13).setFormula("=G" + r + "+H" + r + "+L" + r);
      if (i > 0) {
        sheet.getRange(r, 14).setFormula("=M" + r + "-M" + (r - 1));
      } else {
        sheet.getRange(r, 14).setValue(0);
      }
      sheet.getRange(r, 15).setValue(row[10]);
      formatStorageRow(sheet, r);
    }
  } else {
    recalculateAllChangeFormulas(sheet);
  }

  return sheet;
}

/**
 * UPDATES JUST THE NOTE FOR A SPECIFIC MONTH RECORD IN PORTFOLIO_DATA
 */
function updateRecordNote(monthIso, noteText, token) {
  if (!validateSessionToken_(token)) return authErrorResponse_();
  var targetIso = String(monthIso || "").trim();
  if (!/^\d{4}-(0[1-9]|1[0-2])/.test(targetIso)) {
    throw new Error("Invalid month identifier.");
  }
  var safeNote = sanitizeSheetText_(noteText || "", 2000);
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Portfolio_Data");
    if (!sheet) return buildPortfolioData_();

    var ymTarget = targetIso.substring(0, 7);
    var lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      var dates = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (var i = 0; i < dates.length; i++) {
        var dp = parseIsoDateParts_(dates[i][0]);
        if (dp && dp.ym === ymTarget) {
          sheet.getRange(i + 2, 15).setValue(safeNote);
          break;
        }
      }
    }
    SpreadsheetApp.flush();
    return buildPortfolioData_();
  } finally {
    lock.releaseLock();
  }
}

/**
 * Pure calendar arithmetic to shift "YYYY-MM-01" by deltaMonths (zero timezone risk).
 */
function shiftIsoMonthByOffset_(isoStr, deltaMonths) {
  var dp = parseIsoDateParts_(isoStr);
  if (!dp) throw new Error("Unparseable date: " + isoStr);
  var total = (dp.year * 12) + (dp.month - 1) + Number(deltaMonths);
  var ny = Math.floor(total / 12);
  var nm = (total % 12) + 1;
  return ny + "-" + (nm < 10 ? "0" : "") + nm + "-01";
}

function buildShiftPlan_(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    throw new Error("Portfolio_Data has no data rows.");
  }
  var numRows = lastRow - 1;
  var dateVals = sheet.getRange(2, 1, numRows, 1).getValues();
  var plan = [];
  var seenTargets = {};
  var sortedAsc = true;

  for (var i = 0; i < dateVals.length; i++) {
    var raw = dateVals[i][0];
    if (raw === "" || raw === null || raw === undefined) {
      throw new Error("Blank date cell at row " + (i + 2) + ". Aborting shift to avoid row misalignment.");
    }
    var dp = parseIsoDateParts_(raw);
    if (!dp) {
      throw new Error("Invalid date at row " + (i + 2) + ": " + raw);
    }
    var newIso = shiftIsoMonthByOffset_(dp.iso, -1);
    if (seenTargets[newIso]) {
      throw new Error("Duplicate target date after shifting: " + newIso + " (row " + (i + 2) + "). Aborting.");
    }
    seenTargets[newIso] = true;
    if (plan.length > 0 && dp.iso < plan[plan.length - 1].oldIso) {
      sortedAsc = false;
    }
    plan.push({ row: i + 2, oldIso: dp.iso, newIso: newIso });
  }

  return {
    rows: numRows,
    oldFirst: plan[0].oldIso,
    oldLast: plan[plan.length - 1].oldIso,
    newFirst: plan[0].newIso,
    newLast: plan[plan.length - 1].newIso,
    sortedAsc: sortedAsc,
    plan: plan
  };
}

/**
 * READ-ONLY preview of the -1 month Portfolio_Data migration.
 */
function previewShiftPortfolioData() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Portfolio_Data");
  if (!sheet) throw new Error("Sheet 'Portfolio_Data' not found.");
  var alreadyDone = PropertiesService.getScriptProperties().getProperty("DATE_OFFSET_SHIFT_MINUS1_DONE") === "true";
  var info = buildShiftPlan_(sheet);
  var summary = {
    alreadyDone: alreadyDone,
    rows: info.rows,
    oldFirst: info.oldFirst,
    oldLast: info.oldLast,
    newFirst: info.newFirst,
    newLast: info.newLast,
    sortedAsc: info.sortedAsc,
    sampleStart: info.plan.slice(0, 3),
    sampleEnd: info.plan.slice(Math.max(0, info.plan.length - 5))
  };
  Logger.log(JSON.stringify(summary, null, 2));
  return summary;
}

/**
 * ONE-TIME SAFE MIGRATION: Shifts every Month date in Portfolio_Data back by 1 month.
 * - Refuses to run twice (guarded by DATE_OFFSET_SHIFT_MINUS1_DONE Script Property)
 * - Refuses to run unless the last row is currently 2027-01-01 (so it can never over-shift)
 * - Refuses to run if any blank/invalid date or target collision is detected
 * - Copies Portfolio_Data to Portfolio_Data_Backup_PreShift BEFORE changing any cell
 * - Updates only Column A dates, re-sorts if needed, recalculates MoM formulas, and ensures 2023-07 benchmark exists
 */
function shiftPortfolioDataBackOneMonth() {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var props = PropertiesService.getScriptProperties();
    if (props.getProperty("DATE_OFFSET_SHIFT_MINUS1_DONE") === "true") {
      var msgDone = "Migration already completed earlier (DATE_OFFSET_SHIFT_MINUS1_DONE=true). No changes made.";
      Logger.log(msgDone);
      return { ok: false, skipped: true, message: msgDone };
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Portfolio_Data");
    if (!sheet) throw new Error("Sheet 'Portfolio_Data' not found.");

    var info = buildShiftPlan_(sheet);
    if (info.oldLast !== "2027-01-01") {
      throw new Error(
        "Safety stop: expected last entry to be 2027-01-01, found " + info.oldLast +
        " (range " + info.oldFirst + " to " + info.oldLast + ", " + info.rows + " rows). No changes made."
      );
    }

    // 1. Full backup tab BEFORE touching Portfolio_Data
    var backupName = "Portfolio_Data_Backup_PreShift";
    if (!ss.getSheetByName(backupName)) {
      sheet.copyTo(ss).setName(backupName);
    }

    // 2. Write shifted Column A dates only
    var newDateCol = info.plan.map(function(item) { return [item.newIso]; });
    var colA = sheet.getRange(2, 1, info.rows, 1);
    colA.setValues(newDateCol);
    colA.setNumberFormat(DATE_FORMAT).setHorizontalAlignment("center").setFontColor("#CBD5E1");

    if (!info.sortedAsc && sheet.getLastRow() >= 3) {
      sheet.getRange(2, 1, info.rows, 15).sort({ column: 1, ascending: true });
    }
    recalculateAllChangeFormulas(sheet);

    // 3. Ensure Market_Benchmarks includes 2023-07 baseline row
    try {
      var bSheet = ss.getSheetByName("Market_Benchmarks") || setupBenchmarksSheet(ss);
      var bLast = bSheet.getLastRow();
      var has202307 = false;
      if (bLast >= 2) {
        var bKeys = bSheet.getRange(2, 1, bLast - 1, 1).getValues();
        for (var bi = 0; bi < bKeys.length; bi++) {
          var mv = bKeys[bi][0];
          var rk = (mv instanceof Date)
            ? Utilities.formatDate(mv, Session.getScriptTimeZone(), "yyyy-MM")
            : String(mv || "").trim().substring(0, 7);
          if (rk === "2023-07") { has202307 = true; break; }
        }
      }
      if (!has202307 && MARKET_BENCHMARKS["2023-07"]) {
        var b0 = MARKET_BENCHMARKS["2023-07"];
        var nr = bSheet.getLastRow() + 1;
        var ts = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm");
        bSheet.getRange(nr, 1, 1, 6).setValues([["2023-07", b0.nifty, b0.gold, b0.silver, "Historical Baseline", ts]]);
        formatBenchmarkRow(bSheet, nr);
        if (bSheet.getLastRow() >= 3) {
          bSheet.getRange(2, 1, bSheet.getLastRow() - 1, 6).sort({ column: 1, ascending: true });
        }
      }
    } catch (benchErr) {
      Logger.log("Notice: 2023-07 benchmark insert: " + benchErr);
    }

    // 4. Best-effort sync for the shifted latest month (2026-12)
    try {
      ensureBenchmarkForMonth(ss, info.newLast.substring(0, 7), false);
    } catch (syncErr) {
      Logger.log("Notice: Latest benchmark sync: " + syncErr);
    }

    props.setProperty("DATE_OFFSET_SHIFT_MINUS1_DONE", "true");
    SpreadsheetApp.flush();

    var result = {
      ok: true,
      shiftedRows: info.rows,
      oldFirst: info.oldFirst,
      oldLast: info.oldLast,
      newFirst: info.newFirst,
      newLast: info.newLast,
      backupSheet: backupName
    };
    Logger.log("Shift complete: " + JSON.stringify(result));
    return result;
  } finally {
    lock.releaseLock();
  }
}

function shiftPortfolioDataBackOneMonthMenu() {
  var ui = SpreadsheetApp.getUi();
  try {
    var preview = previewShiftPortfolioData();
    if (preview.alreadyDone) {
      ui.alert("Already Completed", "The -1 month shift has already been applied once. No changes were made.", ui.ButtonSet.OK);
      return;
    }
    if (preview.oldLast !== "2027-01-01") {
      ui.alert(
        "Safety Stop",
        "Expected last entry to be 2027-01-01, found " + preview.oldLast +
        " (range " + preview.oldFirst + " to " + preview.oldLast + ", " + preview.rows + " rows).\n\nNo changes were made.",
        ui.ButtonSet.OK
      );
      return;
    }
    var prompt =
      "Shift " + preview.rows + " rows in Portfolio_Data back by 1 month?\n\n" +
      "First row: " + preview.oldFirst + " -> " + preview.newFirst + "\n" +
      "Last row:  " + preview.oldLast + " -> " + preview.newLast + "\n\n" +
      "A full backup tab ('Portfolio_Data_Backup_PreShift') will be created first.";
    var btn = ui.alert("Confirm -1 Month Date Shift", prompt, ui.ButtonSet.YES_NO);
    if (btn !== ui.Button.YES) return;

    var res = shiftPortfolioDataBackOneMonth();
    ui.alert(
      "Shift Complete",
      "Shifted " + res.shiftedRows + " rows.\nNew range: " + res.newFirst + " to " + res.newLast +
      "\nBackup saved to: " + res.backupSheet,
      ui.ButtonSet.OK
    );
  } catch (err) {
    ui.alert("Migration Aborted", String(err && err.message ? err.message : err), ui.ButtonSet.OK);
  }
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Portfolio Web App")
    .addItem("Clean & Format Storage Sheet", "setupStorageSheet")
    .addItem("Sync & Format Market Benchmarks", "setupBenchmarksSheet")
    .addItem("Fetch Latest Market Benchmark Now", "refreshLatestMarketBenchmark")
    .addSeparator()
    .addItem("Fix 1-Month Offset (Shift Dates -1 Mo)", "shiftPortfolioDataBackOneMonthMenu")
    .addToUi();
}

/**
 * ============================================================================
 * HYBRID MARKET BENCHMARKS ENGINE (Google Sheet + Yahoo Finance Free API)
 * ============================================================================
 */

/**
 * Initializes and styles the dedicated "Market_Benchmarks" sheet tab.
 * Populates all historical months from MARKET_BENCHMARKS baseline if empty.
 */
function setupBenchmarksSheet(ss) {
  if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Market_Benchmarks");
  if (!sheet) {
    sheet = ss.insertSheet("Market_Benchmarks");
  }

  try {
    sheet.getDataRange().breakApart();
  } catch (e) {}

  var headers = [
    "Month",
    "Nifty 50 Index",
    "Gold (10g INR)",
    "Silver (1kg INR)",
    "Source / Notes",
    "Last Synced"
  ];

  sheet.getRange(1, 1, 1, 6).setValues([headers]);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(1);
  sheet.getRange(1, 1, 1, 6)
    .setBackground("#0F172A")
    .setFontColor("#F8FAFC")
    .setFontFamily("Google Sans")
    .setFontSize(10)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");
  sheet.setRowHeight(1, 38);

  if (sheet.getLastRow() < 2) {
    var months = Object.keys(MARKET_BENCHMARKS).sort();
    var rowsToInsert = [];
    var nowTimestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm");
    
    for (var i = 0; i < months.length; i++) {
      var m = months[i];
      var b = MARKET_BENCHMARKS[m];
      rowsToInsert.push([
        m,
        b.nifty,
        b.gold,
        b.silver,
        "Historical Baseline",
        nowTimestamp
      ]);
    }

    if (rowsToInsert.length > 0) {
      sheet.getRange(2, 1, rowsToInsert.length, 6).setValues(rowsToInsert);
      for (var r = 2; r <= rowsToInsert.length + 1; r++) {
        formatBenchmarkRow(sheet, r);
      }
    }
  }

  sheet.setColumnWidth(1, 110);
  sheet.setColumnWidth(2, 130);
  sheet.setColumnWidth(3, 150);
  sheet.setColumnWidth(4, 150);
  sheet.setColumnWidth(5, 220);
  sheet.setColumnWidth(6, 150);

  return sheet;
}

/**
 * Applies dark slate styling matching Portfolio_Data to each row of Market_Benchmarks
 */
function formatBenchmarkRow(sheet, r) {
  var bg = (r % 2 === 0) ? "#0F172A" : "#141E33";
  sheet.getRange(r, 1, 1, 6)
    .setBackground(bg)
    .setFontFamily("Google Sans")
    .setFontSize(9)
    .setVerticalAlignment("middle");

  sheet.getRange(r, 1).setNumberFormat("@").setHorizontalAlignment("center").setFontColor("#CBD5E1").setFontWeight("bold");
  sheet.getRange(r, 2).setNumberFormat("#,##0").setHorizontalAlignment("right").setFontColor("#38BDF8").setFontWeight("bold");
  sheet.getRange(r, 3).setNumberFormat("[$\u20B9]#,##0").setHorizontalAlignment("right").setFontColor("#FACC15").setFontWeight("bold");
  sheet.getRange(r, 4).setNumberFormat("[$\u20B9]#,##0").setHorizontalAlignment("right").setFontColor("#E2E8F0").setFontWeight("bold");
  sheet.getRange(r, 5).setNumberFormat("@").setHorizontalAlignment("left").setFontColor("#94A3B8");
  sheet.getRange(r, 6).setNumberFormat("@").setHorizontalAlignment("center").setFontColor("#64748B");
  sheet.setRowHeight(r, 26);
}

/**
 * Reads all benchmarks from Market_Benchmarks sheet with fallback to MARKET_BENCHMARKS
 */
function getMarketBenchmarksMap(ss) {
  if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Market_Benchmarks");
  if (!sheet || sheet.getLastRow() < 2) {
    sheet = setupBenchmarksSheet(ss);
  }

  var map = {};
  // 1. Seed with in-memory baseline
  for (var k in MARKET_BENCHMARKS) {
    if (MARKET_BENCHMARKS.hasOwnProperty(k)) {
      map[k] = {
        nifty: MARKET_BENCHMARKS[k].nifty,
        gold: MARKET_BENCHMARKS[k].gold,
        silver: MARKET_BENCHMARKS[k].silver,
        repo: MARKET_BENCHMARKS[k].repo || 6.50
      };
    }
  }

  if (!sheet) return map;

  var lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    var data = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
    for (var i = 0; i < data.length; i++) {
      var mVal = data[i][0];
      if (!mVal) continue;
      var ymKey = "";
      if (mVal instanceof Date) {
        ymKey = Utilities.formatDate(mVal, Session.getScriptTimeZone(), "yyyy-MM");
      } else {
        ymKey = String(mVal).trim().substring(0, 7);
      }
      var nifty = Number(data[i][1]) || 0;
      var gold = Number(data[i][2]) || 0;
      var silver = Number(data[i][3]) || 0;
      var repoRate = (MARKET_BENCHMARKS[ymKey] && MARKET_BENCHMARKS[ymKey].repo != null) ? MARKET_BENCHMARKS[ymKey].repo : 5.50;
      if (ymKey && nifty > 0) {
        map[ymKey] = { nifty: nifty, gold: gold, silver: silver, repo: repoRate };
      }
    }
  }
  return map;
}

/**
 * Fetches real-time closing figures for Nifty 50, Gold, and Silver using Google Finance formulas & live market feeds.
 */
/**
 * Fetches live RBI Repo Rate via central bank API with automatic carry-forward fallback
 */
function fetchLiveRepoRate() {
  try {
    var apiKey = PropertiesService.getScriptProperties().getProperty("API_NINJAS_KEY");
    if (apiKey) {
      var res = UrlFetchApp.fetch("https://api.api-ninjas.com/v1/interestrate?country=India", {
        headers: { "User-Agent": "Mozilla/5.0", "X-Api-Key": apiKey },
        muteHttpExceptions: true
      });
      if (res.getResponseCode() === 200) {
        var parsed = JSON.parse(res.getContentText());
        if (Array.isArray(parsed) && parsed[0] && parsed[0].rate_pct) {
          return Number(parsed[0].rate_pct);
        }
      }
    }
  } catch(e) {}

  var months = Object.keys(MARKET_BENCHMARKS).sort();
  if (months.length > 0) {
    var lastMonth = months[months.length - 1];
    return MARKET_BENCHMARKS[lastMonth].repo || 5.50;
  }
  return 5.50;
}

function fetchLiveMarketBenchmarks(sheet, targetRow) {
  var niftyPrice = null;
  var gold10g = null;
  var silver1kg = null;

  // 1. Primary: Native Google Finance engine directly in Google Sheets (100% reliable, zero network/CORS blocks)
  if (sheet && targetRow) {
    try {
      sheet.getRange(targetRow, 2).setFormula('=IFERROR(GOOGLEFINANCE("INDEXNSE:NIFTY_50"), "")');
      sheet.getRange(targetRow, 3).setFormula('=IFERROR(GOOGLEFINANCE("NSE:GOLDBEES") * 1250, "")');
      sheet.getRange(targetRow, 4).setFormula('=IFERROR(GOOGLEFINANCE("NSE:SILVERBEES") * 1070, "")');
      SpreadsheetApp.flush();

      var nGf = Math.round(Number(sheet.getRange(targetRow, 2).getValue()));
      var gGf = Math.round(Number(sheet.getRange(targetRow, 3).getValue()));
      var sGf = Math.round(Number(sheet.getRange(targetRow, 4).getValue()));

      if (nGf > 20000) niftyPrice = nGf;
      if (gGf > 50000) gold10g = gGf;
      if (sGf > 50000) silver1kg = sGf;
    } catch(gfErr) {
      Logger.log("Google Finance formula notice: " + gfErr);
    }
  }

  // 2. Secondary: Yahoo Finance endpoints via UrlFetchApp
  if (!niftyPrice || !gold10g || !silver1kg) {
    try {
      var headers = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };
      var requests = [
        { url: "https://query1.finance.yahoo.com/v8/finance/chart/%5ENSEI?range=1d&interval=1d", muteHttpExceptions: true, headers: headers },
        { url: "https://query1.finance.yahoo.com/v8/finance/chart/GC=F?range=1d&interval=1d", muteHttpExceptions: true, headers: headers },
        { url: "https://query1.finance.yahoo.com/v8/finance/chart/SI=F?range=1d&interval=1d", muteHttpExceptions: true, headers: headers },
        { url: "https://query1.finance.yahoo.com/v8/finance/chart/INR=X?range=1d&interval=1d", muteHttpExceptions: true, headers: headers }
      ];

      var responses = UrlFetchApp.fetchAll(requests);

      try {
        var nRes = JSON.parse(responses[0].getContentText());
        if (nRes && nRes.chart && nRes.chart.result && nRes.chart.result[0]) {
          niftyPrice = Math.round(nRes.chart.result[0].meta.regularMarketPrice);
        }
      } catch(e) {}

      try {
        var gRes = JSON.parse(responses[1].getContentText());
        var sRes = JSON.parse(responses[2].getContentText());
        var iRes = JSON.parse(responses[3].getContentText());
        var usdinr = Number(iRes.chart.result[0].meta.regularMarketPrice) || 85.0;
        var goldUsd = Number(gRes.chart.result[0].meta.regularMarketPrice);
        var silverUsd = Number(sRes.chart.result[0].meta.regularMarketPrice);
        var dutyMult = Number(PropertiesService.getScriptProperties().getProperty("BULLION_DUTY_MULT")) || 1.0918;
        if (goldUsd) gold10g = Math.round(goldUsd * usdinr * (10 / 31.1034768) * dutyMult);
        if (silverUsd) silver1kg = Math.round(silverUsd * usdinr * (1000 / 31.1034768) * dutyMult);
      } catch(e) {}
    } catch(e) {}
  }

  // 3. Truthful fallback labeling (carry-forward caller fallback if live feed failed)
  var liveRepo = fetchLiveRepoRate();
  var usedLive = Boolean(niftyPrice && gold10g && silver1kg);
  return {
    nifty: niftyPrice || 0,
    gold: gold10g || 0,
    silver: silver1kg || 0,
    repo: liveRepo,
    source: usedLive ? "Auto-Fetched (Live Market Feed)" : "Partial / Carried Forward Fallback"
  };
}

/**
 * Ensures that a benchmark entry exists in Market_Benchmarks for the given ymKey ("YYYY-MM").
 * If missing, automatically fetches live data and saves it to the sheet.
 */
function ensureBenchmarkForMonth(ss, ymKey, forceRefresh) {
  if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Market_Benchmarks");
  if (!sheet) {
    sheet = setupBenchmarksSheet(ss);
  }

  var existingRow = -1;
  var lastRow = sheet.getLastRow();
  var fallbackBench = { nifty: 24537, gold: 148255, silver: 189957 };

  if (lastRow >= 2) {
    var data = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
    for (var i = 0; i < data.length; i++) {
      var mVal = data[i][0];
      var rowKey = (mVal instanceof Date) 
        ? Utilities.formatDate(mVal, Session.getScriptTimeZone(), "yyyy-MM")
        : String(mVal).trim().substring(0, 7);
      
      if (rowKey === ymKey) {
        existingRow = i + 2;
        fallbackBench = {
          nifty: Number(data[i][1]) || fallbackBench.nifty,
          gold: Number(data[i][2]) || fallbackBench.gold,
          silver: Number(data[i][3]) || fallbackBench.silver
        };
        break;
      }
      if (Number(data[i][1]) > 0) {
        fallbackBench = {
          nifty: Number(data[i][1]),
          gold: Number(data[i][2]),
          silver: Number(data[i][3])
        };
      }
    }
  }

  if (existingRow !== -1 && !forceRefresh) {
    return fallbackBench; // Already recorded
  }

  var targetRow = (existingRow !== -1) ? existingRow : (sheet.getLastRow() + 1);

  // Fetch live market data (using Google Finance + Yahoo Finance), falling back to last known row
  var finalBench = fetchLiveMarketBenchmarks(sheet, targetRow);
  if (!finalBench.nifty) finalBench.nifty = fallbackBench.nifty;
  if (!finalBench.gold) finalBench.gold = fallbackBench.gold;
  if (!finalBench.silver) finalBench.silver = fallbackBench.silver;
  var nowTimestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm");

  sheet.getRange(targetRow, 1).setValue(ymKey);
  sheet.getRange(targetRow, 2).setValue(finalBench.nifty);
  sheet.getRange(targetRow, 3).setValue(finalBench.gold);
  sheet.getRange(targetRow, 4).setValue(finalBench.silver);
  sheet.getRange(targetRow, 5).setValue(finalBench.source);
  sheet.getRange(targetRow, 6).setValue(nowTimestamp);
  formatBenchmarkRow(sheet, targetRow);

  if (sheet.getLastRow() >= 3) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, 6).sort({ column: 1, ascending: true });
  }

  SpreadsheetApp.flush();
  return finalBench;
}

/**
 * On-demand trigger to fetch or refresh benchmark for the current month.
 */
function refreshLatestMarketBenchmark() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var today = new Date();
  var ymKey = Utilities.formatDate(today, Session.getScriptTimeZone(), "yyyy-MM");
  return ensureBenchmarkForMonth(ss, ymKey, true);
}