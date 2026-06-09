function parseJSONSafe(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw) ?? fallback;
    } catch (error) {
        console.warn(`Unable to parse localStorage.${key}`, error);
        return fallback;
    }
}

function createDefaultProgress() {
    const result = {};
    for (let i = 1; i <= 90; i++) {
        result[i] = { wakeup: "pending", meditation: "pending", reading: "pending" };
    }
    return result;
}

function createDefaultIdentity() {
    const result = {};
    for (let i = 1; i <= 90; i++) {
        result[i] = { smartXP: 0, strongXP: 0, wealthyXP: 0, smartNotes: "", strongNotes: "", wealthyNotes: "" };
    }
    return result;
}

function createDefaultReflections() {
    const result = {};
    for (let i = 1; i <= 90; i++) {
        result[i] = { learned: "", win: "", failure: "", fear: "", dnotes: "", gratitude: "" };
    }
    return result;
}

function createDefaultMattered() {
    const result = {};
    for (let i = 1; i <= 90; i++) {
        result[i] = { did_it_matter: "pending" };
    }
    return result;
}

function createDefaultCompleted() {
    const result = {};
    for (let i = 1; i <= 90; i++) {
        result[i] = { done: false };
    }
    return result;
}

function ensureDayEntries(data, factory) {
    for (let i = 1; i <= 90; i++) {
        if (!data[i]) {
            data[i] = factory(i);
        }
    }
    return data;
}

let progress = ensureDayEntries(parseJSONSafe("progress", createDefaultProgress()), createDefaultProgress);
let identity = ensureDayEntries(parseJSONSafe("identity", createDefaultIdentity()), createDefaultIdentity);
let reflections = ensureDayEntries(parseJSONSafe("reflection", createDefaultReflections()), createDefaultReflections);
let mattered = ensureDayEntries(parseJSONSafe("mattered", createDefaultMattered()), createDefaultMattered);
let completed = ensureDayEntries(parseJSONSafe("completed", createDefaultCompleted()), createDefaultCompleted);
let streak = localStorage.getItem("streak") || 0;
let fully_completed_days = localStorage.getItem("fully_completed_day") || 0;
let notesEveryday = parseJSONSafe("notesEveryday", []);
let excusesMade = parseJSONSafe("excusesMade", []);

console.log(progress);
console.log(identity);
console.log(reflections);

function countTask() {
    let wakeupCount = 0;
    let meditationCount = 0;
    let readingCount = 0;

    for (let i = 1; i <= 90; i++) {
        if (progress[i].wakeup === "done") {
            wakeupCount++;
        }
        if (progress[i].meditation === "done") {
            meditationCount++;
        }
        if (progress[i].reading === "done") {
            readingCount++;
        }
    }

    const wakeupPercent = Math.round((wakeupCount / 90) * 100);
    const meditationPercent = Math.round((meditationCount / 90) * 100);
    const readingPercent = Math.round((readingCount / 90) * 100);

    document.getElementById("wakeup-box").textContent = `Wakeup: ${wakeupCount}/90`;
    document.getElementById("meditation-box").textContent = `Meditation: ${meditationCount}/90`;
    document.getElementById("reading-box").textContent = `Reading: ${readingCount}/90`;

    const wakeupPercentNode = document.getElementById("wakeup-percent");
    const meditationPercentNode = document.getElementById("meditation-percent");
    const readingPercentNode = document.getElementById("reading-percent");

    if (wakeupPercentNode) wakeupPercentNode.textContent = `${wakeupPercent}%`;
    if (meditationPercentNode) meditationPercentNode.textContent = `${meditationPercent}%`;
    if (readingPercentNode) readingPercentNode.textContent = `${readingPercent}%`;
}

function calculateXP() {
    let totalSmart = 0;
    let totalStrong = 0;
    let totalWealthy = 0;
    let totalIdentity = 0;
    for (let i = 1; i <= 90; i++) {
        totalSmart += identity[i].smartXP;
        totalStrong += identity[i].strongXP;
        totalWealthy += identity[i].wealthyXP;
    }
    totalIdentity = totalSmart + totalStrong + totalWealthy;

    const smartPercent = Math.min(100, Math.round((totalSmart / 630) * 100));
    const strongPercent = Math.min(100, Math.round((totalStrong / 630) * 100));
    const wealthyPercent = Math.min(100, Math.round((totalWealthy / 630) * 100));
    const identityPercent = Math.min(100, Math.round((totalIdentity / 1890) * 100));

    document.getElementById("total-SmartXP").textContent = `Total Smart XP: ${totalSmart} / 630 (${smartPercent}%)`;
    document.getElementById("total-StrongXP").textContent = `Total Strong XP: ${totalStrong} / 630 (${strongPercent}%)`;
    document.getElementById("total-WealthyXP").textContent = `Total Wealthy XP: ${totalWealthy} / 630 (${wealthyPercent}%)`;
    document.getElementById("total-IdentityXP").textContent = `Total XP: ${totalIdentity} / 1890 (${identityPercent}%)`;

    const smartBar = document.getElementById("smart-total-bar");
    const strongBar = document.getElementById("strong-total-bar");
    const wealthyBar = document.getElementById("wealthy-total-bar");
    const identityBar = document.getElementById("identity-total-bar");

    if (smartBar) smartBar.style.width = `${smartPercent}%`;
    if (strongBar) strongBar.style.width = `${strongPercent}%`;
    if (wealthyBar) wealthyBar.style.width = `${wealthyPercent}%`;
    if (identityBar) identityBar.style.width = `${identityPercent}%`;
}

function excusesAndNotes() {
    document.getElementById("notes-history").textContent = notesEveryday;
    document.getElementById("excuses-history").textContent = excusesMade;
}


function renderReflectionHistory() {
    let containerOBJ = document.getElementById("learned-history");
    let winOBJ = document.getElementById("win-history");
    let failureOBJ = document.getElementById("failure-history");
    let fearOBJ = document.getElementById("fear-history");
    let dnotesOBJ = document.getElementById("dnotes-history");

    for (let i = 1; i <= 90; i++) {
        let p = document.createElement("p");
        let q = document.createElement("p");
        let r = document.createElement("p");
        let s = document.createElement("p");
        let t = document.createElement("p");

        p.textContent = `Day ${i}: ${reflections[i].learned}`;
        q.textContent = `Day ${i}: ${reflections[i].win}`;
        r.textContent = `Day ${i}: ${reflections[i].failure}`;
        s.textContent = `Day ${i}: ${reflections[i].fear}`;
        t.textContent = `Day ${i}: ${reflections[i].dnotes}`;

        containerOBJ.appendChild(p);
        winOBJ.appendChild(q);
        failureOBJ.appendChild(r);
        fearOBJ.appendChild(s);
        dnotesOBJ.appendChild(t);
    }
}

function xpAnalysis() {
    let xpOBJ = document.getElementById("xp-analysis");
    for (let i = 1; i <= 90; i++) {
        let p = document.createElement("p");
        let total = identity[i].smartXP + identity[i].strongXP + identity[i].wealthyXP;
        let rank;
        if (total >= 0 && total <= 4) {
            rank = "Wanderer";
        }
        else if (total >= 5 && total <= 9) {
            rank = "Student";
        }
        else if (total >= 10 && total <= 14) {
            rank = "Builder";
        }
        else if (total >= 15 && total <= 19) {
            rank = "Warrior";
        }
        else if (total >= 20) {
            rank = "Legend";
        }

        p.textContent = `Day ${i}: ${total}xp - ${rank}`;
        xpOBJ.appendChild(p);
    }

}

function formatJSONDownload(data) {
    return JSON.stringify(data, null, 2);
}

function downloadJSON(filename, payload) {
    const blob = new Blob([formatJSONDownload(payload)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function calculateRankLabel(total) {
    if (total >= 20) return "Legend";
    if (total >= 15) return "Warrior";
    if (total >= 10) return "Builder";
    if (total >= 5) return "Student";
    return "Wanderer";
}

function computeCurrentStreak() {
    let streakCount = 0;
    for (let i = 90; i >= 1; i--) {
        const dayProgress = progress[i] || { wakeup: "pending", meditation: "pending", reading: "pending" };
        if (dayProgress.wakeup === "done" && dayProgress.meditation === "done" && dayProgress.reading === "done") {
            streakCount++;
        } else {
            break;
        }
    }
    return streakCount;
}

function buildAnalyticsReport() {
    let totalSmart = 0;
    let totalStrong = 0;
    let totalWealthy = 0;
    let bestDay = 1;
    let bestDayScore = -Infinity;
    let worstDay = 1;
    let worstDayScore = Infinity;
    let daysWithXP = 0;
    let wakeupCount = 0;
    let meditationCount = 0;
    let readingCount = 0;
    const rankDistribution = { Wanderer: 0, Student: 0, Builder: 0, Warrior: 0, Legend: 0 };

    for (let i = 1; i <= 90; i++) {
        const dayIdentity = identity[i] || { smartXP: 0, strongXP: 0, wealthyXP: 0 };
        const smart = Number(dayIdentity.smartXP) || 0;
        const strong = Number(dayIdentity.strongXP) || 0;
        const wealthy = Number(dayIdentity.wealthyXP) || 0;
        const totalDayXP = smart + strong + wealthy;

        totalSmart += smart;
        totalStrong += strong;
        totalWealthy += wealthy;

        if (totalDayXP > 0) {
            daysWithXP++;
        }

        if (totalDayXP > bestDayScore) {
            bestDayScore = totalDayXP;
            bestDay = i;
        }
        if (totalDayXP < worstDayScore) {
            worstDayScore = totalDayXP;
            worstDay = i;
        }

        const rankLabel = calculateRankLabel(totalDayXP);
        rankDistribution[rankLabel] = (rankDistribution[rankLabel] || 0) + 1;

        const dayProgress = progress[i] || { wakeup: "pending", meditation: "pending", reading: "pending" };
        if (dayProgress.wakeup === "done") wakeupCount++;
        if (dayProgress.meditation === "done") meditationCount++;
        if (dayProgress.reading === "done") readingCount++;
    }

    const wakeupPercent = Math.round((wakeupCount / 90) * 100);
    const meditationPercent = Math.round((meditationCount / 90) * 100);
    const readingPercent = Math.round((readingCount / 90) * 100);
    const currentStreak = Number(streak) || computeCurrentStreak();
    const fullyCompletedDays = Number(fully_completed_days) || Object.values(completed).filter((day) => day.done).length;

    return {
        "Best Day": bestDay,
        "Worst Day": worstDay,
        "Total Smart XP": totalSmart,
        "Total Strong XP": totalStrong,
        "Total Wealthy XP": totalWealthy,
        "Total Identity XP": totalSmart + totalStrong + totalWealthy,
        "Wakeup completion count": wakeupCount,
        "Meditation completion count": meditationCount,
        "Reading completion count": readingCount,
        "Wakeup completion percentage": `${wakeupPercent}%`,
        "Meditation completion percentage": `${meditationPercent}%`,
        "Reading completion percentage": `${readingPercent}%`,
        "Current streak": currentStreak,
        "Fully completed days": fullyCompletedDays,
        "Total days with any XP": daysWithXP,
        "Rank distribution": rankDistribution
    };
}

function exportJourneyData() {
    const exportPayload = {
        exportedAt: new Date().toISOString(),
        progress,
        identity,
        reflection: reflections,
        mattered,
        completed,
        streak,
        fully_completed_day: fully_completed_days,
        notesEveryday,
        excusesMade
    };
    downloadJSON("90-day-journey.json", exportPayload);
}

function exportAnalyticsReport() {
    const analyticsPayload = buildAnalyticsReport();
    downloadJSON("90-day-analytics.json", analyticsPayload);
}

function attachExportListeners() {
    const journeyButton = document.getElementById("export-journey-btn");
    const analyticsButton = document.getElementById("export-analytics-btn");
    if (journeyButton) {
        journeyButton.addEventListener("click", exportJourneyData);
    }
    if (analyticsButton) {
        analyticsButton.addEventListener("click", exportAnalyticsReport);
    }
}

attachExportListeners();

function dayScoring(){
    let bestDay=1;
    let bestDayScore = 0;
    let notSoBestDay=1;
    let notSoBestDayScore = Infinity;
    for(let i=1; i<=90; i++){
        let total = identity[i].smartXP + identity[i].strongXP + identity[i].wealthyXP;
        if(total > bestDayScore){
            bestDayScore = total;
            bestDay = i;
        }
        if(total < notSoBestDayScore && total > 0){
            notSoBestDayScore = total;
            notSoBestDay = i;
        }
    }
    let bestDayOBJ = document.getElementById("best-day");
    let notSoBestDayOBJ = document.getElementById("not-so-best-day");
    bestDayOBJ.textContent = `Best Day: ${bestDay} - Identity Score: ${bestDayScore}`;
    notSoBestDayOBJ.textContent = `Not So Best Day: ${notSoBestDay} - Identity Score: ${notSoBestDayScore}`;
}



function identityAnalysis(){
    let smartOBJ = document.getElementById("smart-history");
    let strongOBJ = document.getElementById("strong-history");
    let wealthyOBJ = document.getElementById("wealthy-history");
    let identityOBJ = document.getElementById("identity-history");

    
    for(let i=1; i<=90; i++){
        let p = document.createElement("p");
        let q = document.createElement("p");
        let r = document.createElement("p");
        let s = document.createElement("p");

        let smart = identity[i].smartNotes;
        let strong = identity[i].strongNotes;
        let wealthy = identity[i].wealthyNotes;

        p.textContent = `Day ${i}: ${smart}`;
        q.textContent = `Day ${i}: ${strong}`;
        r.textContent = `Day ${i}: ${wealthy}`;
        s.textContent = `Day ${i}: \n Smart: ${smart} \n Strong: ${strong} \n Wealthy: ${wealthy}`;

        smartOBJ.appendChild(p);
        strongOBJ.appendChild(q);
        wealthyOBJ.appendChild(r);
        identityOBJ.appendChild(s);
    }
}






function RenderHistory() {
    document.getElementById("streak-box").textContent = `Current Streak: ${streak} days`;
    document.getElementById("completed-box").textContent = `Fully Completed Days: ${fully_completed_days}`;

}


dayScoring();
identityAnalysis();
excusesAndNotes();
renderReflectionHistory();
calculateXP();
countTask();
RenderHistory();
xpAnalysis();