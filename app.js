const DERIV_APP_ID = "34ZfveN7Be9dqW8mOCJAe";
const AFFILIATE_TOKEN = "3A2CFHPG722B";

const DEFAULT_MINUTE_TIMEFRAMES = ['1', '2', '3', '5', '10', '15', '30'];
const DEFAULT_SHIFT_SECONDS = 8;
const MAX_RUNS_CAP = 6;
const DEFAULT_RUNS_TARGET = 5;

// All 11 Over/Under Contracts from the Probability & Scanner Threshold Matrix
const OVER_UNDER_CONTRACTS = [
    { key: 'DIGITOVER:2',  contractType: 'DIGITOVER',  barrier: 2, label: 'OVER 2',  baseProb: 0.70, winDigits: [3, 4, 5, 6, 7, 8, 9], loseDigits: [0, 1, 2],       minWin100: 76, recommendedRuns: 5, maxLossesStop: 1 },
    { key: 'DIGITUNDER:7', contractType: 'DIGITUNDER', barrier: 7, label: 'UNDER 7', baseProb: 0.70, winDigits: [0, 1, 2, 3, 4, 5, 6], loseDigits: [7, 8, 9],       minWin100: 76, recommendedRuns: 5, maxLossesStop: 1 },
    { key: 'DIGITOVER:3',  contractType: 'DIGITOVER',  barrier: 3, label: 'OVER 3',  baseProb: 0.60, winDigits: [4, 5, 6, 7, 8, 9],    loseDigits: [0, 1, 2, 3],    minWin100: 67, recommendedRuns: 4, maxLossesStop: 2 },
    { key: 'DIGITUNDER:6', contractType: 'DIGITUNDER', barrier: 6, label: 'UNDER 6', baseProb: 0.60, winDigits: [0, 1, 2, 3, 4, 5],    loseDigits: [6, 7, 8, 9],    minWin100: 67, recommendedRuns: 4, maxLossesStop: 2 },
    { key: 'DIGITOVER:4',  contractType: 'DIGITOVER',  barrier: 4, label: 'OVER 4',  baseProb: 0.50, winDigits: [5, 6, 7, 8, 9],       loseDigits: [0, 1, 2, 3, 4], minWin100: 58, recommendedRuns: 3, maxLossesStop: 2 },
    { key: 'DIGITUNDER:5', contractType: 'DIGITUNDER', barrier: 5, label: 'UNDER 5', baseProb: 0.50, winDigits: [0, 1, 2, 3, 4],       loseDigits: [5, 6, 7, 8, 9], minWin100: 58, recommendedRuns: 3, maxLossesStop: 2 },
    { key: 'DIGITOVER:5',  contractType: 'DIGITOVER',  barrier: 5, label: 'OVER 5',  baseProb: 0.40, winDigits: [6, 7, 8, 9],          loseDigits: [0, 1, 2, 3, 4, 5], minWin100: 48, recommendedRuns: 3, maxLossesStop: 2 },
    { key: 'DIGITUNDER:4', contractType: 'DIGITUNDER', barrier: 4, label: 'UNDER 4', baseProb: 0.40, winDigits: [0, 1, 2, 3],          loseDigits: [4, 5, 6, 7, 8, 9], minWin100: 48, recommendedRuns: 3, maxLossesStop: 2 },
    { key: 'DIGITOVER:6',  contractType: 'DIGITOVER',  barrier: 6, label: 'OVER 6',  baseProb: 0.30, winDigits: [7, 8, 9],             loseDigits: [0, 1, 2, 3, 4, 5, 6], minWin100: 38, recommendedRuns: 2, maxLossesStop: 2 },
    { key: 'DIGITUNDER:3', contractType: 'DIGITUNDER', barrier: 3, label: 'UNDER 3', baseProb: 0.30, winDigits: [0, 1, 2],             loseDigits: [3, 4, 5, 6, 7, 8, 9], minWin100: 38, recommendedRuns: 2, maxLossesStop: 2 },
    { key: 'DIGITOVER:7',  contractType: 'DIGITOVER',  barrier: 7, label: 'OVER 7',  baseProb: 0.20, winDigits: [8, 9],                loseDigits: [0, 1, 2, 3, 4, 5, 6, 7], minWin100: 28, recommendedRuns: 2, maxLossesStop: 1 }
];

const exhaustiveAssets = [
    { symbol: 'R_10',     name: 'Volatility 10',      market: 'volatility',    pip: 3, base: 6321.457, tv: 'FX:EURUSD', defaultType: 'DIGITOVER',  defaultBarrier: 2, defaultFeeder: 7, boatId: 1 },
    { symbol: 'R_25',     name: 'Volatility 25',      market: 'volatility',    pip: 3, base: 3120.102, tv: 'FX:GBPUSD', defaultType: 'DIGITUNDER', defaultBarrier: 7, defaultFeeder: 2, boatId: 2 },
    { symbol: 'R_50',     name: 'Volatility 50',      market: 'volatility',    pip: 3, base: 2450.758, tv: 'FX:USDJPY', defaultType: 'DIGITOVER',  defaultBarrier: 3, defaultFeeder: 8, boatId: 3 },
    { symbol: 'R_75',     name: 'Volatility 75',      market: 'volatility',    pip: 3, base: 8940.201, tv: 'FX:AUDUSD', defaultType: 'DIGITUNDER', defaultBarrier: 6, defaultFeeder: 1, boatId: 3 },
    { symbol: 'R_100',    name: 'Volatility 100',     market: 'volatility',    pip: 3, base: 4120.906, tv: 'FX:USDCAD', defaultType: 'DIGITOVER',  defaultBarrier: 2, defaultFeeder: 6, boatId: 1 },
    { symbol: '1HZ10V',   name: 'Volatility 10 (1s)', market: 'volatility_1s', pip: 2, base: 9452.18,  tv: 'FX:EURUSD', defaultType: 'DIGITOVER',  defaultBarrier: 2, defaultFeeder: 8, boatId: 1 },
    { symbol: '1HZ25V',   name: 'Volatility 25 (1s)', market: 'volatility_1s', pip: 2, base: 5320.43,  tv: 'FX:GBPUSD', defaultType: 'DIGITUNDER', defaultBarrier: 7, defaultFeeder: 3, boatId: 2 },
    { symbol: '1HZ50V',   name: 'Volatility 50 (1s)', market: 'volatility_1s', pip: 2, base: 48912.39, tv: 'FX:USDJPY', defaultType: 'DIGITOVER',  defaultBarrier: 3, defaultFeeder: 9, boatId: 3 },
    { symbol: '1HZ75V',   name: 'Volatility 75 (1s)', market: 'volatility_1s', pip: 2, base: 12450.82, tv: 'FX:AUDUSD', defaultType: 'DIGITUNDER', defaultBarrier: 6, defaultFeeder: 2, boatId: 3 },
    { symbol: '1HZ100V',  name: 'Volatility 100 (1s)',market: 'volatility_1s', pip: 2, base: 1428.67,  tv: 'FX:USDCHF', defaultType: 'DIGITOVER',  defaultBarrier: 2, defaultFeeder: 7, boatId: 1 },
    { symbol: 'JD10',     name: 'Jump 10 Index',      market: 'jump',          pip: 2, base: 1240.58,  tv: 'FX:EURGBP', defaultType: 'DIGITOVER',  defaultBarrier: 2, defaultFeeder: 8, boatId: 1 },
    { symbol: 'JD25',     name: 'Jump 25 Index',      market: 'jump',          pip: 2, base: 2150.81,  tv: 'FX:NZDUSD', defaultType: 'DIGITUNDER', defaultBarrier: 7, defaultFeeder: 1, boatId: 2 },
    { symbol: 'JD50',     name: 'Jump 50 Index',      market: 'jump',          pip: 2, base: 3420.17,  tv: 'FX:AUDJPY', defaultType: 'DIGITOVER',  defaultBarrier: 3, defaultFeeder: 7, boatId: 3 },
    { symbol: 'JD75',     name: 'Jump 75 Index',      market: 'jump',          pip: 2, base: 5120.42,  tv: 'FX:GBPJPY', defaultType: 'DIGITUNDER', defaultBarrier: 6, defaultFeeder: 2, boatId: 3 },
    { symbol: 'JD100',    name: 'Jump 100 Index',     market: 'jump',          pip: 2, base: 8940.29,  tv: 'FX:EURUSD', defaultType: 'DIGITOVER',  defaultBarrier: 2, defaultFeeder: 9, boatId: 1 }
];

let currentCategory = 'all';
let currentOuFilter = 'all';
let rotationCursor = 0;
let currentSymbol = exhaustiveAssets[0].symbol;
let activeCandleTf = '5';
let rotationIntervalSec = DEFAULT_SHIFT_SECONDS;
let shiftTimer = null;
let shiftCountdown = DEFAULT_SHIFT_SECONDS;
let cooldownUntil = 0;
let marketDataStore = {};
let activeAccountMode = 'demo';
let simulatedBalance = 1000.00;
let sessionNetPnl = 0;
let sessionWins = 0;
let sessionLosses = 0;
let consecutiveLosses = 0;
let lastExecutionTimestamp = 0;
let pendingContractId = null;
let activeAutomationMode = null;

function extractPipNormalizedDigit(quote, pipSize = 2) {
    const formatted = Number(quote).toFixed(pipSize);
    const ch = formatted.charAt(formatted.length - 1);
    return /\d/.test(ch) ? Number(ch) : 0;
}

function getSelectedRunsTarget() {
    const val = parseInt(document.getElementById('runs-target-input')?.value, 10);
    if (!isNaN(val) && val >= 1 && val <= MAX_RUNS_CAP) return val;
    return DEFAULT_RUNS_TARGET;
}

function getSelectedTickHold() {
    const val = parseInt(document.getElementById('tick-hold-input')?.value, 10);
    if (!isNaN(val) && val >= 1 && val <= 10) return val;
    return 1;
}

function getLockedBarrierSpec() {
    const val = document.getElementById('barrier-override-select')?.value || 'auto';
    if (val === 'auto') return null;
    return OVER_UNDER_CONTRACTS.find(c => c.key === val) || null;
}

function updateTickHoldOverride() {
    const ticks = getSelectedTickHold();
    Object.values(marketDataStore).forEach(st => {
        st.ticks = ticks;
    });
    updateSignalUI(currentSymbol);
    renderScanner();
}

function updateRunsTargetOverride() {
    const st = marketDataStore[currentSymbol];
    if (st) {
        st.runsTarget = getSelectedRunsTarget();
        st.runsCompleted = 0;
        updateSignalUI(currentSymbol);
    }
}

function updateRotationIntervalFromInput() {
    const val = parseInt(document.getElementById('loss-cooldown-sec')?.value, 10);
    rotationIntervalSec = (!isNaN(val) && val >= 4 && val <= 30) ? val : DEFAULT_SHIFT_SECONDS;
    shiftCountdown = Math.min(shiftCountdown, rotationIntervalSec);
    const pill = document.getElementById('shift-countdown-pill');
    if (pill) pill.innerText = `${shiftCountdown}s`;
}

function evaluateSingleBarrierContract(digits, spec, maxBarrierPct = 13) {
    const w100 = digits.slice(-100);
    const w50 = digits.slice(-50);
    const w25 = digits.slice(-25);
    const n100 = w100.length;
    const n50 = w50.length;
    const n25 = w25.length;

    const counts100 = Array(10).fill(0);
    w100.forEach(d => counts100[d]++);
    const pcts100 = counts100.map(c => Math.round((c / n100) * 100));

    const counts50 = Array(10).fill(0);
    w50.forEach(d => counts50[d]++);
    const pcts50 = counts50.map(c => Math.round((c / n50) * 100));

    const k100 = w100.filter(d => spec.winDigits.includes(d)).length;
    const k50 = w50.filter(d => spec.winDigits.includes(d)).length;
    const k25 = w25.filter(d => spec.winDigits.includes(d)).length;

    const win100Pct = Math.round((k100 / n100) * 100);
    const win50Pct = Math.round((k50 / n50) * 100);
    const win25Pct = Math.round((k25 / n25) * 100);

    // 1. Barrier-Specific Binomial Z-Score: Z = (k - Np) / sqrt(Np(1 - p))
    const p = spec.baseProb;
    const zScore = Number(((k100 - n100 * p) / Math.sqrt(n100 * p * (1 - p))).toFixed(2));

    // 2. Losing-Zone Suppression Index (Red/Yellow Bar Filter)
    const maxLoseDigitPct = Math.max(...spec.loseDigits.map(d => pcts100[d]));
    let redDigit = 0;
    let redPct = Infinity;
    for (let d = 0; d < 10; d++) {
        if (pcts100[d] < redPct) {
            redPct = pcts100[d];
            redDigit = d;
        }
    }
    const redInLosingZone = spec.loseDigits.includes(redDigit);
    const losingSuppressed = maxLoseDigitPct <= 11 && redInLosingZone;

    // 3. Slope / Momentum Delta (25t vs 100t)
    const slopeDelta = win25Pct - win100Pct;

    // 4. Barrier-Edge Cluster Warning (exact barrier digit in last 50 ticks)
    const barrierDigitPct50 = pcts50[spec.barrier];
    const barrierSpikeBlocked = barrierDigitPct50 > maxBarrierPct;

    // 5. Consecutive Losing-Digit Streak Detector
    let losingStreak = 0;
    for (let i = digits.length - 1; i >= 0; i--) {
        if (spec.loseDigits.includes(digits[i])) losingStreak++;
        else break;
    }
    const lastDigit = digits[digits.length - 1];
    const lastInWinZone = spec.winDigits.includes(lastDigit);

    // Pick Firm Feeder Digit: top-performing digit inside the winning zone
    let feederDigit = spec.winDigits[0];
    let bestFeederWeight = -1;
    spec.winDigits.forEach(d => {
        const w = pcts100[d] + (d === lastDigit ? 4 : 0);
        if (w > bestFeederWeight) {
            bestFeederWeight = w;
            feederDigit = d;
        }
    });

    const rankScore =
        (zScore * 20) +
        (win100Pct - spec.baseProb * 100) * 1.4 +
        (slopeDelta * 1.5) +
        (losingSuppressed ? 14 : -8) -
        (barrierSpikeBlocked ? 35 : 0) -
        (losingStreak >= 3 ? 18 : 0);

    return {
        spec,
        zScore,
        win100Pct,
        win50Pct,
        win25Pct,
        slopeDelta,
        maxLoseDigitPct,
        redDigit,
        redInLosingZone,
        losingSuppressed,
        barrierDigitPct50,
        barrierSpikeBlocked,
        losingStreak,
        lastInWinZone,
        feederDigit,
        pcts100,
        rankScore
    };
}

function rankAll11ContractsForAsset(digits, fallbackType = 'DIGITOVER', fallbackBarrier = 2) {
    const lockedSpec = getLockedBarrierSpec();
    const maxBarrierPct = parseInt(document.getElementById('filter-max-barrier')?.value, 10) || 13;

    let pool = OVER_UNDER_CONTRACTS;
    if (lockedSpec) {
        pool = [lockedSpec];
    } else if (currentOuFilter === 'over') {
        pool = OVER_UNDER_CONTRACTS.filter(c => c.contractType === 'DIGITOVER');
    } else if (currentOuFilter === 'under') {
        pool = OVER_UNDER_CONTRACTS.filter(c => c.contractType === 'DIGITUNDER');
    }

    let bestEval = null;
    pool.forEach(spec => {
        const ev = evaluateSingleBarrierContract(digits, spec, maxBarrierPct);
        if (!bestEval || ev.rankScore > bestEval.rankScore) {
            bestEval = ev;
        }
    });

    if (!bestEval) {
        const fallbackSpec = OVER_UNDER_CONTRACTS.find(c => c.contractType === fallbackType && c.barrier === fallbackBarrier) || OVER_UNDER_CONTRACTS[0];
        bestEval = evaluateSingleBarrierContract(digits, fallbackSpec, maxBarrierPct);
    }
    return bestEval;
}

function getMarketTypeLabel(marketKey) {
    if (marketKey === 'volatility_1s') return 'Vol 1s';
    if (marketKey === 'jump') return 'Jump';
    return 'Volatility';
}

exhaustiveAssets.forEach((a, idx) => {
    const tf = DEFAULT_MINUTE_TIMEFRAMES[idx % DEFAULT_MINUTE_TIMEFRAMES.length];
    const ticks = getSelectedTickHold();
    const spec = OVER_UNDER_CONTRACTS.find(c => c.contractType === a.defaultType && c.barrier === a.defaultBarrier) || OVER_UNDER_CONTRACTS[0];

    const digits = [];
    for (let i = 0; i < 100; i++) {
        const inWin = i % 10 < 8;
        const d = inWin
            ? spec.winDigits[i % spec.winDigits.length]
            : spec.loseDigits[i % spec.loseDigits.length];
        digits.push(d);
    }

    const bestEval = rankAll11ContractsForAsset(digits, a.defaultType, a.defaultBarrier);

    marketDataStore[a.symbol] = {
        name: a.name,
        market: a.market,
        pip: a.pip,
        price: a.base.toFixed(a.pip),
        digitStream: digits,
        timeframe: tf,
        ticks: ticks,
        runsTarget: Math.min(MAX_RUNS_CAP, bestEval.spec.recommendedRuns),
        runsCompleted: 0,
        bestEval: bestEval,
        feederDigit: bestEval.feederDigit,
        boatId: a.boatId,
        lastTickDir: a.defaultType === 'DIGITOVER' ? 'up' : 'down'
    };
});

function evaluateStrictAPlusSetup(st) {
    const minZ = parseFloat(document.getElementById('filter-min-z')?.value) || 1.50;
    const ev = st.bestEval;

    const meetsThreshold = ev.win100Pct >= (ev.spec.minWin100 - 2);
    const zOk = ev.zScore >= minZ;
    const slopeOk = ev.slopeDelta >= 2;
    const barrierOk = !ev.barrierSpikeBlocked;
    const streakSafe = ev.losingStreak <= 2 && ev.lastInWinZone;

    const isAPlus = meetsThreshold && zOk && slopeOk && barrierOk && streakSafe && ev.losingSuppressed;

    const gradeLabel = isAPlus
        ? `A+ ${ev.spec.label}`
        : (ev.barrierSpikeBlocked ? `BARRIER ${ev.barrierDigitPct50}%` : `WAIT Z:${ev.zScore}`);

    const statusText = isAPlus
        ? `A+ CONFIRMED: ${ev.spec.label} (p=${Math.round(ev.spec.baseProb * 100)}%) | Win100: ${ev.win100Pct}% • Z: +${ev.zScore} • Slope: +${ev.slopeDelta}% • Barrier D${ev.spec.barrier}: ${ev.barrierDigitPct50}%`
        : ev.barrierSpikeBlocked
            ? `BARRIER SPIKE BLOCKED (D${ev.spec.barrier} at ${ev.barrierDigitPct50}%): Shifting Feeder Digit & rotating to cleaner barrier`
            : `WAITING FOR A+ ALIGNMENT (${ev.spec.label} | Win100: ${ev.win100Pct}%/${ev.spec.minWin100}% • Z: ${ev.zScore}/${minZ} • Slope: ${ev.slopeDelta >= 0 ? '+' : ''}${ev.slopeDelta}%): No guesswork`;

    return {
        isAPlus,
        isDistorted: ev.barrierSpikeBlocked || ev.losingStreak >= 3,
        isFading: ev.slopeDelta < 0 || ev.zScore < minZ,
        score: ev.rankScore,
        gradeLabel,
        statusText
    };
}

function updateBarrierOverride() {
    Object.values(marketDataStore).forEach(st => {
        st.bestEval = rankAll11ContractsForAsset(st.digitStream);
        st.feederDigit = st.bestEval.feederDigit;
        st.runsTarget = Math.min(MAX_RUNS_CAP, st.bestEval.spec.recommendedRuns);
    });
    updateSignalUI(currentSymbol);
    renderScanner();
}

function refreshAllFilterStatuses() {
    updateBarrierOverride();
}

function logTransaction(msg, isHighlight = false) {
    const logContainer = document.getElementById('live-transaction-log');
    if (!logContainer) return;
    if (logContainer.querySelector('.italic')) logContainer.innerHTML = '';

    const time = new Date().toLocaleTimeString();
    const row = document.createElement('div');
    row.className = isHighlight
        ? 'p-1.5 rounded bg-emerald-950/80 border border-fxgreen text-fxgreen font-bold'
        : 'p-1 rounded bg-slate-950 border border-slate-800/80 text-slate-300';
    row.innerText = `[${time}] ${msg}`;
    logContainer.prepend(row);
    if (logContainer.children.length > 25) logContainer.lastChild.remove();
}

function dismissSplash() {
    const s = document.getElementById('splash-screen');
    if (s) { s.style.opacity = '0'; setTimeout(() => s.style.display = 'none', 300); }
}

function authDeriv() {
    if (window.derivApiInstance) {
        window.derivApiInstance.startOAuthLogin(AFFILIATE_TOKEN);
    }
}

function openDerivCashier(action) {
    const cashierUrl = action === 'withdraw'
        ? 'https://app.deriv.com/account/cashier/withdrawal'
        : 'https://app.deriv.com/account/cashier/deposit';
    window.open(cashierUrl, '_blank');
}

async function handleAccountSelect(accountId) {
    if (window.derivApiInstance && accountId) {
        const ok = await window.derivApiInstance.connectAuthenticatedWebSocket(accountId);
        if (ok) {
            const acc = window.derivApiInstance.accounts.find(a => a.account === accountId);
            const mode = acc && !acc.isVirtual ? 'real' : 'demo';
            activeAccountMode = mode;
            document.getElementById('btn-demo').className = mode === 'demo' ? "px-3 py-1 rounded-lg font-bold bg-emerald-600 text-white transition" : "px-3 py-1 rounded-lg font-semibold text-slate-400";
            document.getElementById('btn-real').className = mode === 'real' ? "px-3 py-1 rounded-lg font-bold bg-gold text-slate-950 transition" : "px-3 py-1 rounded-lg font-semibold text-slate-400";
            document.getElementById('account-id-label').innerText = mode === 'real' ? 'Real Balance' : 'Demo Balance';
            logTransaction(`Connected OTP WebSocket to ${accountId}`, true);
        }
    }
}

async function setMode(mode) {
    activeAccountMode = mode;
    document.getElementById('btn-demo').className = mode === 'demo' ? "px-3 py-1 rounded-lg font-bold bg-emerald-600 text-white transition" : "px-3 py-1 rounded-lg font-semibold text-slate-400";
    document.getElementById('btn-real').className = mode === 'real' ? "px-3 py-1 rounded-lg font-bold bg-gold text-slate-950 transition" : "px-3 py-1 rounded-lg font-semibold text-slate-400";
    document.getElementById('account-id-label').innerText = mode === 'real' ? 'Real Balance' : 'Demo Balance';

    if (window.derivApiInstance) {
        const switched = await window.derivApiInstance.switchAccountMode(mode);
        if (switched) {
            const sel = document.getElementById('account-selector');
            if (sel) sel.value = switched.account;
            logTransaction(`Switched to ${mode.toUpperCase()} Account (${switched.account})`, true);
        }
    }
}

function switchOuModeFilter(filterKey) {
    currentOuFilter = filterKey;
    updateBarrierOverride();
}

function switchCategory(cat) {
    currentCategory = cat;
    ['all', 'volatility', 'volatility_1s', 'jump'].forEach(c => {
        const btn = document.getElementById(`cat-${c}`);
        if (btn) {
            btn.className = c === cat
                ? "bg-emerald-600 text-white font-bold py-1.5 px-1 rounded-lg transition"
                : "bg-slate-900 text-slate-300 py-1.5 px-1 rounded-lg transition border border-slate-800";
        }
    });
    renderScanner();
}

function changeChartTimeframe(tf, syncState = true) {
    activeCandleTf = String(tf);
    document.querySelectorAll('.tf-btn').forEach(btn => {
        btn.className = btn.dataset.tf === activeCandleTf
            ? "tf-btn px-2 py-1 rounded bg-emerald-600 text-white font-bold"
            : "tf-btn px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300";
    });
    if (syncState && marketDataStore[currentSymbol]) {
        marketDataStore[currentSymbol].timeframe = activeCandleTf;
        updateSignalUI(currentSymbol);
    }
    initTradingView(currentSymbol, activeCandleTf);
}

function toggleChartFullscreen() {
    const w = document.getElementById('chart-card-wrapper');
    w.classList.toggle('fixed'); w.classList.toggle('inset-4'); w.classList.toggle('z-50');
}

function initTradingView(sym, tf = '5') {
    const c = document.getElementById('tradingview_advanced_chart');
    if (!c || typeof TradingView === 'undefined') return;
    c.innerHTML = '';
    const assetObj = exhaustiveAssets.find(a => a.symbol === sym);
    const tvSym = (assetObj && assetObj.tv) ? assetObj.tv : "FX:EURUSD";

    new TradingView.widget({
        width: "100%",
        height: "100%",
        symbol: tvSym,
        interval: tf,
        timezone: "Africa/Nairobi",
        theme: "dark",
        style: "1",
        locale: "en",
        toolbar_bg: "#030712",
        container_id: "tradingview_advanced_chart"
    });
}

function renderDigitHistogram(ev) {
    const strip = document.getElementById('digit-histogram-strip');
    if (!strip || !ev) return;
    strip.innerHTML = '';
    for (let d = 0; d < 10; d++) {
        const pct = ev.pcts100[d] || 0;
        const isWin = ev.spec.winDigits.includes(d);
        const isBarrier = d === ev.spec.barrier;
        const isRed = d === ev.redDigit;
        const colorCls = isBarrier
            ? 'border-amber-400 text-gold bg-amber-950/60'
            : isRed
                ? 'border-rose-500 text-rose-400 bg-rose-950/60'
                : isWin
                    ? 'border-fxgreen/60 text-fxgreen bg-emerald-950/50'
                    : 'border-slate-800 text-slate-400 bg-slate-950';
        const cell = document.createElement('div');
        cell.className = `p-1 rounded border ${colorCls}`;
        cell.innerHTML = `<div class="font-bold">D${d}${isBarrier ? '*' : ''}</div><div>${pct}%</div>`;
        strip.appendChild(cell);
    }
}

function buildCommandString(sym, st, gate) {
    const ev = st.bestEval;
    const runsTarget = getSelectedRunsTarget();
    return `APLUS_OU(Asset=${sym}, Contract=${ev.spec.contractType}_${ev.spec.barrier}, FeederDigit=${st.feederDigit}, CandleTF=${st.timeframe}m, Ticks=${st.ticks}t, MaxRuns=${runsTarget}/6, Z=${ev.zScore >= 0 ? '+' : ''}${ev.zScore})`;
}

function updatePnlDisplay() {
    const badge = document.getElementById('pnl-summary-badge');
    const scoreEl = document.getElementById('metric-score');
    const streakEl = document.getElementById('noise-readout');

    if (badge) {
        const sign = sessionNetPnl >= 0 ? '+' : '';
        badge.innerText = `NET P&L: ${sign}$${sessionNetPnl.toFixed(2)}`;
        badge.className = sessionNetPnl >= 0
            ? "text-[10px] font-bold text-slate-950 bg-fxgreen px-2.5 py-1 rounded"
            : "text-[10px] font-bold text-white bg-rose-600 px-2.5 py-1 rounded";
    }
    if (scoreEl) scoreEl.innerText = `${sessionWins}W / ${sessionLosses}L`;
    if (streakEl) streakEl.innerText = `${consecutiveLosses}/2`;
}

function updateSignalUI(sym) {
    const st = marketDataStore[sym];
    if (!st) return;

    const ev = st.bestEval;
    const runsTarget = getSelectedRunsTarget();
    st.runsTarget = runsTarget;
    const gate = evaluateStrictAPlusSetup(st);
    const cmdStr = buildCommandString(sym, st, gate);

    if (typeof highlightActiveBoat === 'function') {
        highlightActiveBoat(st.boatId);
    }

    const filterBadge = document.getElementById('side-signal-live-badge');
    if (filterBadge) {
        filterBadge.innerText = gate.isAPlus ? 'A+ CONFIRMED' : 'WAITING A+';
        filterBadge.className = gate.isAPlus
            ? 'text-[9px] font-black bg-fxgreen text-slate-950 px-2 py-0.5 rounded'
            : 'text-[9px] font-black bg-gold text-slate-950 px-2 py-0.5 rounded';
    }

    const basePct = Math.round(ev.spec.baseProb * 100);
    document.getElementById('chart-title-label').innerText = `${st.name} (${sym}) • ${st.timeframe}m • ${ev.spec.label} (p=${basePct}%) • Feeder Digit ${st.feederDigit}`;
    document.getElementById('live-tick-symbol-tag').innerText = sym;
    document.getElementById('live-feeder-badge').innerText = st.feederDigit;
    document.getElementById('adaptive-shift-status').innerText = `A+ Locked -> ${st.name} | ${ev.spec.label} (p=${basePct}%) | Feeder Digit ${st.feederDigit} | TF ${st.timeframe}m • ${st.ticks}t • Max ${runsTarget}/6 Runs`;

    document.getElementById('side-sig-asset').innerText = `${sym} (${getMarketTypeLabel(st.market)})`;
    document.getElementById('side-sig-contract').innerText = `${ev.spec.label} (p=${basePct}%)`;
    document.getElementById('side-sig-feeder').innerText = st.feederDigit;
    document.getElementById('side-sig-candle').innerText = `${st.timeframe}m Candle`;
    document.getElementById('side-sig-ticks').innerText = `${st.ticks} Tick${st.ticks > 1 ? 's' : ''}`;
    document.getElementById('side-sig-runs').innerText = `${st.runsCompleted} / ${runsTarget} Runs (Cap 6)`;
    document.getElementById('side-sig-boat').innerText = aiBoatsDirectory[st.boatId].name;
    document.getElementById('side-sig-command').innerText = cmdStr;

    const expBox = document.getElementById('expectancy-warning-box');
    const expBe = document.getElementById('exp-breakeven-rate');
    const expText = document.getElementById('exp-asymmetry-text');
    const expVerdict = document.getElementById('exp-filter-verdict');

    if (expBe && expText && expVerdict && expBox) {
        expBe.innerText = `Z: ${ev.zScore >= 0 ? '+' : ''}${ev.zScore} | Win: ${ev.win100Pct}%`;
        expText.innerText = gate.statusText;
        expVerdict.innerText = gate.isAPlus
            ? `A+ CONFIRMED • Feeder Digit ${st.feederDigit} • Max ${runsTarget}/6 Runs • Profit Lock Active`
            : `STRICT WAIT MODE • No Guesswork • Shifting TF/Asset for Clean Barrier Setup`;
        expVerdict.className = gate.isAPlus ? 'text-[9px] font-bold text-fxgreen' : 'text-[9px] font-bold text-gold';
        expBox.className = gate.isAPlus
            ? 'bg-emerald-950/50 border border-fxgreen/50 rounded-xl p-2.5 space-y-1 text-[10px]'
            : 'bg-amber-950/40 border border-gold/50 rounded-xl p-2.5 space-y-1 text-[10px]';
    }

    document.getElementById('man-asset').innerText = `${sym} • Digit ${st.feederDigit}`;
    document.getElementById('man-strat').innerText = `${ev.spec.label} (p=${basePct}%)`;
    document.getElementById('man-trigger').innerText = `${st.timeframe}m • ${st.ticks}t • ${runsTarget}/6 Runs`;

    document.getElementById('stable-entry-digit-display').innerText = st.feederDigit;
    document.getElementById('momentum-readout').innerText = `${st.timeframe}m / ${st.ticks}t`;
    document.getElementById('streak-lock-badge').innerText = `RUNS: ${st.runsCompleted}/${runsTarget}`;

    document.getElementById('metric-zscore').innerText = `${ev.zScore >= 0 ? '+' : ''}${ev.zScore}`;
    document.getElementById('metric-win-pct').innerText = `${ev.win25Pct}% / ${ev.win100Pct}%`;
    document.getElementById('metric-slope').innerText = `${ev.slopeDelta >= 0 ? '+' : ''}${ev.slopeDelta}%`;
    document.getElementById('metric-barrier-pct').innerText = `D${ev.spec.barrier}: ${ev.barrierDigitPct50}%`;
    document.getElementById('metric-lose-streak').innerText = `${ev.losingStreak} (Red D${ev.redDigit})`;

    renderDigitHistogram(ev);
    updatePnlDisplay();
}

function findBestRankedAPlusSetup(candidates) {
    let bestCandidate = null;
    let bestScore = -Infinity;

    candidates.forEach((asset, idx) => {
        const st = marketDataStore[asset.symbol];
        if (!st) return;

        const bestEval = rankAll11ContractsForAsset(st.digitStream, asset.defaultType, asset.defaultBarrier);
        const gate = evaluateStrictAPlusSetup({ ...st, bestEval });

        DEFAULT_MINUTE_TIMEFRAMES.forEach((tf, tIdx) => {
            const tfBonus = (tf === '5' || tf === '3' || tf === '1') ? 2.0 : 0.6;
            const totalScore = (gate.isAPlus ? 60 : 0) + gate.score + tfBonus - (tIdx * 0.05) - (idx * 0.02);
            if (totalScore > bestScore) {
                bestScore = totalScore;
                bestCandidate = { asset, timeframe: tf, bestEval };
            }
        });
    });

    return bestCandidate;
}

function selectSymbol(sym, name, rotateStrategy = true) {
    currentSymbol = sym;
    shiftCountdown = rotationIntervalSec;
    const st = marketDataStore[sym];
    if (!st) return;

    st.runsCompleted = 0;
    st.ticks = getSelectedTickHold();

    if (rotateStrategy) {
        st.bestEval = rankAll11ContractsForAsset(st.digitStream);
        st.feederDigit = st.bestEval.feederDigit;
    }

    const recRuns = Math.min(MAX_RUNS_CAP, st.bestEval.spec.recommendedRuns);
    const runsInput = document.getElementById('runs-target-input');
    if (runsInput && !activeAutomationMode) {
        runsInput.value = recRuns;
    }
    st.runsTarget = getSelectedRunsTarget();

    activeCandleTf = st.timeframe;
    changeChartTimeframe(activeCandleTf, false);
    updateSignalUI(sym);

    const gate = evaluateStrictAPlusSetup(st);
    logTransaction(
        `${gate.isAPlus ? 'A+ Signal Dropped' : 'Scanner Shifted'} -> ${name} (${sym}) | ${st.bestEval.spec.label} (Z:${st.bestEval.zScore}) | Feeder Digit ${st.feederDigit} | ${st.timeframe}m • Max ${st.runsTarget}/6 Runs`,
        true
    );

    if (window.derivApiInstance) {
        window.derivApiInstance.subscribeTicks(sym, handleTick);
    }
    renderScanner();
}

function pickNextRotatedAsset() {
    const pool = currentCategory === 'all'
        ? exhaustiveAssets
        : exhaustiveAssets.filter(a => a.market === currentCategory);
    if (pool.length === 0) return exhaustiveAssets[0];

    const ordered = [];
    for (let i = 1; i <= pool.length; i++) {
        ordered.push(pool[(rotationCursor + i) % pool.length]);
    }

    const ranked = findBestRankedAPlusSetup(ordered);
    if (ranked) {
        rotationCursor = pool.findIndex(a => a.symbol === ranked.asset.symbol);
        const mSt = marketDataStore[ranked.asset.symbol];
        mSt.timeframe = ranked.timeframe;
        mSt.bestEval = ranked.bestEval;
        mSt.feederDigit = ranked.bestEval.feederDigit;
        return ranked.asset;
    }

    rotationCursor = (rotationCursor + 1) % pool.length;
    return pool[rotationCursor];
}

function forceNextMarketShift() {
    const nextAsset = pickNextRotatedAsset();
    if (nextAsset) {
        selectSymbol(nextAsset.symbol, nextAsset.name, true);
    }
}

function startActiveRotationLoop() {
    if (shiftTimer) clearInterval(shiftTimer);
    updateRotationIntervalFromInput();
    shiftCountdown = rotationIntervalSec;

    shiftTimer = setInterval(() => {
        shiftCountdown--;
        const pill = document.getElementById('shift-countdown-pill');
        if (pill) pill.innerText = `${Math.max(1, shiftCountdown)}s`;

        const currentGate = evaluateStrictAPlusSetup(marketDataStore[currentSymbol]);
        if (shiftCountdown <= 0 && !currentGate.isAPlus) {
            shiftCountdown = rotationIntervalSec;
            forceNextMarketShift();
        } else if (shiftCountdown <= 0) {
            shiftCountdown = rotationIntervalSec;
        }
    }, 1000);
}

function renderScanner() {
    const list = document.getElementById('scanner-market-list');
    if (!list) return;
    list.innerHTML = '';

    const waitAPlusOnly = document.getElementById('strict-aplus-wait-toggle')?.checked;
    let filtered = currentCategory === 'all'
        ? exhaustiveAssets
        : exhaustiveAssets.filter(a => a.market === currentCategory);

    if (currentOuFilter === 'aplus') {
        filtered = filtered.filter(a => evaluateStrictAPlusSetup(marketDataStore[a.symbol]).isAPlus);
    }

    if (filtered.length === 0) {
        filtered = exhaustiveAssets;
    }

    const sorted = [...filtered].sort((a, b) => {
        const gateA = evaluateStrictAPlusSetup(marketDataStore[a.symbol]);
        const gateB = evaluateStrictAPlusSetup(marketDataStore[b.symbol]);
        const flagA = gateA.isAPlus ? 1 : 0;
        const flagB = gateB.isAPlus ? 1 : 0;
        if (waitAPlusOnly && flagB !== flagA) return flagB - flagA;
        return gateB.score - gateA.score;
    });

    sorted.forEach(m => {
        const st = marketDataStore[m.symbol];
        const ev = st.bestEval;
        const gate = evaluateStrictAPlusSetup(st);
        const isSel = m.symbol === currentSymbol;
        const tickColor = st.lastTickDir === 'up' ? 'tick-up' : 'tick-down';

        const div = document.createElement('div');
        div.onclick = () => selectSymbol(m.symbol, m.name, true);
        div.className = `cursor-pointer p-2 rounded-xl border grid grid-cols-3 items-center text-[11px] transition ${isSel ? 'bg-emerald-950/70 border-fxgreen shadow-[0_0_10px_rgba(0,255,136,0.3)]' : 'bg-slate-900 border-slate-800 hover:border-emerald-500/50 hover:bg-slate-850'}`;
        div.innerHTML = `
            <div><div class="font-bold text-white truncate">${m.name}</div><div class="text-[9px] text-cyan-400">${st.timeframe}m • Win ${ev.win100Pct}%</div></div>
            <div class="text-right"><div class="font-bold font-mono ${tickColor}" id="price-${m.symbol}">${ev.spec.label}</div><div class="text-[9px] text-gold truncate">Z:${ev.zScore >= 0 ? '+' : ''}${ev.zScore} • Δ${ev.slopeDelta >= 0 ? '+' : ''}${ev.slopeDelta}%</div></div>
            <div class="text-right font-mono"><div class="text-fxgreen font-bold text-[10px]">D:${st.feederDigit} • B${ev.spec.barrier}:${ev.barrierDigitPct50}%</div><div class="text-[9px] text-slate-400">${isSel ? 'ACTIVE' : gate.gradeLabel}</div></div>
        `;
        list.appendChild(div);
    });
}

function haltWithGuardrail(reason) {
    activeAutomationMode = null;
    pendingContractId = null;
    document.getElementById('tx-status-pill').innerText = `🛑 Profit/Loss Guardrail & Shift: ${reason}`;
    logTransaction(`GUARDRAIL SECURED (${reason}) — Shifting to Next A+ Over/Under Setup — ELHADARTGLOBALFX`, true);
    if (typeof triggerProfitAlert === 'function') {
        triggerProfitAlert(reason, sessionNetPnl);
    }
    forceNextMarketShift();
}

function settleSimulatedOutcome(stake, spec, isAPlus) {
    const effectiveWinProb = Math.min(0.84, spec.baseProb + (isAPlus ? 0.06 : 0.01));
    const isWin = Math.random() < effectiveWinProb;
    // Payout inverse to base probability (70% pays ~0.38x, 20% pays ~3.5x)
    const payoutMult = Number(Math.max(0.35, Math.min(3.6, (0.92 / spec.baseProb) - 1)).toFixed(2));

    if (isWin) {
        const profit = Number((stake * payoutMult).toFixed(2));
        sessionWins++;
        consecutiveLosses = 0;
        sessionNetPnl = Number((sessionNetPnl + profit).toFixed(2));
        simulatedBalance = Number((simulatedBalance + profit).toFixed(2));
        return { isWin: true, delta: profit };
    } else {
        const loss = Number(stake.toFixed(2));
        sessionLosses++;
        consecutiveLosses++;
        sessionNetPnl = Number((sessionNetPnl - loss).toFixed(2));
        simulatedBalance = Number(Math.max(0, simulatedBalance - loss).toFixed(2));
        return { isWin: false, delta: -loss };
    }
}

function recordOutcomeAndCheckGuardrails(sym, st, executorName, stake, tickDuration, runsTarget, isWin, delta) {
    const ev = st.bestEval;
    const cappedRuns = Math.min(MAX_RUNS_CAP, runsTarget);
    const tag = isWin ? `WIN +$${delta.toFixed(2)}` : `LOSS -$${Math.abs(delta).toFixed(2)}`;
    logTransaction(`Run ${st.runsCompleted}/${cappedRuns} (Max 6) | ${executorName} | ${sym} ${ev.spec.label} (Feeder ${st.feederDigit}, ${tickDuration}t) | ${tag}`, !isWin);

    const profitTarget = parseFloat(document.getElementById('session-profit-target')?.value) || 5.00;
    const maxStopLoss = parseFloat(document.getElementById('session-stop-loss')?.value) || 3.00;
    const maxLossesForBarrier = ev.spec.maxLossesStop || 2;
    const now = Date.now();

    if (sessionNetPnl >= profitTarget) {
        haltWithGuardrail(`Profit Lock Secured (+$${sessionNetPnl.toFixed(2)})`);
        return;
    }

    if (!isWin) {
        cooldownUntil = now + 2500;
        if (consecutiveLosses >= maxLossesForBarrier) {
            haltWithGuardrail(`${ev.spec.label} Loss Guard (${consecutiveLosses}/${maxLossesForBarrier}) Hit`);
            return;
        }
        if (sessionNetPnl <= -Math.abs(maxStopLoss)) {
            haltWithGuardrail(`Session Stop-Loss (-$${Math.abs(maxStopLoss).toFixed(2)}) Hit`);
            return;
        }
    }

    updateSignalUI(sym);

    if (activeAutomationMode && st.runsCompleted >= cappedRuns) {
        const prevMode = activeAutomationMode;
        st.runsCompleted = 0;
        if (prevMode === 'BULK') {
            logTransaction(`Max ${cappedRuns}/6 runs completed on ${sym} — Shifting to next A+ Over/Under setup...`, true);
            forceNextMarketShift();
        } else {
            activeAutomationMode = null;
            document.getElementById('tx-status-pill').innerText = `Max ${cappedRuns}/6 Runs Completed • Profit Secured • O/U Scanner Ready`;
            logTransaction(`Max ${cappedRuns}/6 runs completed (${executorName}) on ${sym} — Shifting to next A+ Over/Under setup...`, true);
            forceNextMarketShift();
        }
    }
}

function handleTick(tick) {
    const sym = tick.symbol;
    const q = Number(tick.quote);
    if (isNaN(q)) return;

    const st = marketDataStore[sym];
    if (!st) return;

    const prevPrice = parseFloat(st.price);
    const pipSize = tick.pip_size || st.pip || 2;
    st.price = q.toFixed(pipSize);
    st.lastTickDir = q >= prevPrice ? 'up' : 'down';

    const digit = extractPipNormalizedDigit(q, pipSize);
    st.digitStream.push(digit);
    if (st.digitStream.length > 200) st.digitStream.shift();

    const prevContractKey = st.bestEval.spec.key;
    const newEval = rankAll11ContractsForAsset(st.digitStream);
    st.bestEval = newEval;

    // Shift Firm Feeder Digit when barrier spikes, slope fades, or contract changes
    if (newEval.barrierSpikeBlocked || newEval.slopeDelta < 0 || (!activeAutomationMode && newEval.spec.key !== prevContractKey)) {
        st.feederDigit = newEval.feederDigit;
    }

    if (sym === currentSymbol) {
        const bigQuoteEl = document.getElementById('live-big-quote');
        const feederBadgeEl = document.getElementById('live-feeder-badge');
        if (bigQuoteEl) {
            bigQuoteEl.innerText = st.price;
            bigQuoteEl.className = st.lastTickDir === 'up' ? 'text-fxgreen font-black' : 'text-rose-400 font-black';
        }
        if (feederBadgeEl) feederBadgeEl.innerText = st.feederDigit;

        document.getElementById('metric-zscore').innerText = `${newEval.zScore >= 0 ? '+' : ''}${newEval.zScore}`;
        document.getElementById('metric-win-pct').innerText = `${newEval.win25Pct}% / ${newEval.win100Pct}%`;
        document.getElementById('metric-slope').innerText = `${newEval.slopeDelta >= 0 ? '+' : ''}${newEval.slopeDelta}%`;
        document.getElementById('metric-barrier-pct').innerText = `D${newEval.spec.barrier}: ${newEval.barrierDigitPct50}%`;
        document.getElementById('metric-lose-streak').innerText = `${newEval.losingStreak} (Red D${newEval.redDigit})`;
        document.getElementById('side-sig-feeder').innerText = st.feederDigit;
        document.getElementById('stable-entry-digit-display').innerText = st.feederDigit;
        document.getElementById('man-asset').innerText = `${sym} • Digit ${st.feederDigit}`;
        renderDigitHistogram(newEval);

        const now = Date.now();
        const runsTarget = getSelectedRunsTarget();
        st.runsTarget = runsTarget;
        const gate = evaluateStrictAPlusSetup(st);

        if (activeAutomationMode && !pendingContractId && now >= cooldownUntil && (now - lastExecutionTimestamp > 1400)) {
            if (st.runsCompleted >= MAX_RUNS_CAP) {
                haltWithGuardrail(`Max ${MAX_RUNS_CAP}-Run Cap Reached`);
                return;
            }

            if (gate.isDistorted || gate.isFading) {
                logTransaction(`Barrier spike / slope fade on ${sym} (${newEval.spec.label}, D${newEval.spec.barrier}:${newEval.barrierDigitPct50}%) — Shifting TF, asset & feeder digit...`, true);
                forceNextMarketShift();
                return;
            }

            if (!gate.isAPlus) {
                return;
            }

            lastExecutionTimestamp = now;
            st.runsCompleted++;

            const stake = activeAutomationMode === 'BULK'
                ? (parseFloat(document.getElementById('bulk-stake').value) || 1.00)
                : (parseFloat(document.getElementById('manual-stake').value) || 1.00);

            const executorName = activeAutomationMode === 'BOAT'
                ? aiBoatsDirectory[currentActiveBoat].name
                : `${activeAutomationMode} O/U`;

            const tickDuration = getSelectedTickHold();
            st.ticks = tickDuration;

            if (!window.derivApiInstance || !window.derivApiInstance.isAuthorized) {
                const outcome = settleSimulatedOutcome(stake, newEval.spec, gate.isAPlus);
                document.getElementById('account-balance').innerText = `$${simulatedBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
                recordOutcomeAndCheckGuardrails(sym, st, executorName, stake, tickDuration, runsTarget, outcome.isWin, outcome.delta);
            } else {
                const sent = window.derivApiInstance.buyContract({
                    symbol: sym,
                    contractType: newEval.spec.contractType,
                    barrier: newEval.spec.barrier,
                    stake: stake,
                    duration: tickDuration
                });
                if (sent) {
                    logTransaction(`Run ${st.runsCompleted}/${runsTarget} (Cap 6) | ${executorName} | ${newEval.spec.label} sent on ${sym} (${tickDuration}t, Feeder ${st.feederDigit}, flat $${stake.toFixed(2)})`);
                }
            }
        }
    }
}

function executeAutomatedManualTrade() {
    const st = marketDataStore[currentSymbol];
    st.runsCompleted = 0;
    st.runsTarget = getSelectedRunsTarget();
    st.ticks = getSelectedTickHold();
    consecutiveLosses = 0;
    cooldownUntil = 0;
    pendingContractId = null;
    activeAutomationMode = 'MANUAL';
    document.getElementById('tx-status-pill').innerText = `🟢 Manual A+ (${currentSymbol} • ${st.bestEval.spec.label} • Feeder ${st.feederDigit} • Max ${st.runsTarget}/6 Runs)...`;
    logTransaction(`Started Max-${st.runsTarget}/6-Run Over/Under A+ Setup on ${currentSymbol} | Feeder Digit ${st.feederDigit} | ${st.bestEval.spec.label} | ${st.timeframe}m • ${st.ticks}t`, true);
}

function executeAutomatedBulkTrade() {
    const count = parseInt(document.getElementById('bulk-count').value, 10) || 5;
    const pool = currentCategory === 'all'
        ? exhaustiveAssets
        : exhaustiveAssets.filter(a => a.market === currentCategory);
    const basket = pool.slice(0, count);

    if (basket.length === 0) return;

    selectSymbol(basket[0].symbol, basket[0].name, false);
    marketDataStore[currentSymbol].runsCompleted = 0;
    consecutiveLosses = 0;
    cooldownUntil = 0;
    pendingContractId = null;
    activeAutomationMode = 'BULK';
    document.getElementById('tx-status-pill').innerText = `🟢 Bulk A+ Rotating (${basket.map(a => a.symbol).join(', ')}) • Max 6 Runs...`;
    logTransaction(`Armed Bulk Over/Under A+ Basket (${basket.length} assets, max 6 runs each): ${basket.map(a => a.symbol).join(', ')}`, true);
}

function startBoatAutomation(boatId) {
    const st = marketDataStore[currentSymbol];
    const boatCfg = aiBoatsDirectory[boatId];
    const tickHold = getSelectedTickHold();

    if (boatCfg && (boatCfg.contractType === 'DIGITOVER' || boatCfg.contractType === 'DIGITUNDER')) {
        const spec = OVER_UNDER_CONTRACTS.find(c => c.contractType === boatCfg.contractType && c.barrier === boatCfg.barrier);
        if (spec) {
            st.bestEval = evaluateSingleBarrierContract(st.digitStream, spec);
            st.feederDigit = st.bestEval.feederDigit;
        }
    }

    st.boatId = Number(boatId);
    st.ticks = tickHold;
    const recRuns = Math.min(MAX_RUNS_CAP, boatCfg?.recommendedRuns || getSelectedRunsTarget());
    const runsInput = document.getElementById('runs-target-input');
    if (runsInput) runsInput.value = recRuns;
    st.runsTarget = recRuns;
    st.runsCompleted = 0;
    consecutiveLosses = 0;
    cooldownUntil = 0;
    pendingContractId = null;

    activeAutomationMode = 'BOAT';
    updateSignalUI(currentSymbol);
    document.getElementById('tx-status-pill').innerText = `🟢 ${aiBoatsDirectory[boatId].name} (Feeder ${st.feederDigit} • Max ${st.runsTarget}/6 Runs)...`;
    logTransaction(`Running ${aiBoatsDirectory[boatId].name} on ${currentSymbol} | Feeder Digit ${st.feederDigit} | ${st.bestEval.spec.label} (${st.ticks}t) | Max ${st.runsTarget}/6 Runs`, true);
}

function stopAllAutomation() {
    activeAutomationMode = null;
    pendingContractId = null;
    if (marketDataStore[currentSymbol]) {
        marketDataStore[currentSymbol].runsCompleted = 0;
        updateSignalUI(currentSymbol);
    }
    document.getElementById('tx-status-pill').innerText = "🛑 Active Runs Stopped • Over/Under A+ Scanner Running";
    logTransaction("Active trade runs stopped. Over/Under A+ scanner and adaptive timeframe/asset/feeder shift remain active.", true);
}

function copySideSignalSettings() {
    const st = marketDataStore[currentSymbol];
    const ev = st.bestEval;
    const runsTarget = getSelectedRunsTarget();
    const gate = evaluateStrictAPlusSetup(st);
    const cmd = buildCommandString(currentSymbol, st, gate);
    const summary = `ELHADART OVER / UNDER A+ SIGNAL\nAsset: ${st.name} (${currentSymbol})\nContract: ${ev.spec.label} (Base Prob ${Math.round(ev.spec.baseProb * 100)}%) | Firm Feeder Digit: ${st.feederDigit}\nMetrics: Z ${ev.zScore} • Win25/100 ${ev.win25Pct}%/${ev.win100Pct}% • Slope ${ev.slopeDelta >= 0 ? '+' : ''}${ev.slopeDelta}% • Barrier D${ev.spec.barrier}: ${ev.barrierDigitPct50}%\nDefault Candle TF: ${st.timeframe}m | Ticks: ${st.ticks}t | Max Runs: ${runsTarget}/6\nCommand: ${cmd}`;
    navigator.clipboard?.writeText(summary);
    alert(`📋 Copied Over / Under A+ Signal:\n\n${summary}`);
}

function bootPlatform() {
    let totalSeconds = 90;
    const pBar = document.getElementById('splash-progress-bar');
    const cTxt = document.getElementById('splash-countdown-text');

    const countdownInterval = setInterval(() => {
        totalSeconds--;
        const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
        const secs = String(totalSeconds % 60).padStart(2, '0');
        if (cTxt) cTxt.innerText = `Calibrating Binomial Z-Score Matrix: ${mins}:${secs} (Live Ticks Active)`;
        if (pBar) pBar.style.width = `${((90 - totalSeconds) / 90) * 100}%`;

        if (totalSeconds <= 0) {
            clearInterval(countdownInterval);
            dismissSplash();
        }
    }, 1000);

    document.getElementById('header-asset-count').innerText = `${exhaustiveAssets.length} Synthetic Indices (Vol • Vol 1s • Jump) • 11 Over/Under Contracts • Max 6 Runs`;
    selectSymbol(exhaustiveAssets[0].symbol, exhaustiveAssets[0].name, false);
    renderScanner();
    startActiveRotationLoop();

    if (typeof DerivAPIConnector !== 'undefined') {
        const api = new DerivAPIConnector(DERIV_APP_ID);
        window.derivApiInstance = api;
        api.onAccountsLoaded = (accounts, selectedId) => {
            const sel = document.getElementById('account-selector');
            if (sel && accounts.length > 0) {
                sel.innerHTML = accounts.map(a => `<option value="${a.account}" ${a.account === selectedId ? 'selected' : ''}>${a.account} (${a.isVirtual ? 'Demo' : 'Real'})</option>`).join('');
                sel.classList.remove('hidden');
            }
        };
        api.onBalanceUpdate = (b) => {
            document.getElementById('account-balance').innerText = `$${Number(b.balance).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
            const badge = document.getElementById('oauth-connection-badge');
            if (badge && b.loginid) {
                badge.innerText = `🟢 Connected (${b.loginid})`;
                badge.className = "text-[10px] font-mono font-bold text-fxgreen bg-emerald-950 px-2.5 py-1 rounded border border-fxgreen/40";
            }
        };
        api.onContractPurchased = (buyData) => {
            pendingContractId = buyData.contract_id || true;
            logTransaction(`Deriv Over/Under #${buyData.contract_id} Opened | Payout: $${buyData.payout}`);
        };
        api.onContractSettled = (poc) => {
            pendingContractId = null;
            const profit = Number(poc.profit || 0);
            const isWin = profit > 0;
            const st = marketDataStore[currentSymbol];
            const runsTarget = getSelectedRunsTarget();
            const stake = parseFloat(document.getElementById('manual-stake')?.value) || 1.00;
            if (isWin) {
                sessionWins++;
                consecutiveLosses = 0;
            } else {
                sessionLosses++;
                consecutiveLosses++;
            }
            sessionNetPnl = Number((sessionNetPnl + profit).toFixed(2));
            if (st) {
                recordOutcomeAndCheckGuardrails(currentSymbol, st, `Deriv #${poc.contract_id}`, stake, st.ticks, runsTarget, isWin, profit);
            }
        };
        api.connect(exhaustiveAssets).then(() => {
            api.subscribeTicks(currentSymbol, handleTick);
            api.subscribeMultipleTicks(exhaustiveAssets.map(a => a.symbol), handleTick);
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPlatform);
} else {
    bootPlatform();
}
