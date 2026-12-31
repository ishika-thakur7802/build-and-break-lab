//mock db
const database = ["India", "Japan", "Indonesia"];
//initialise the cache
let cache = [...database];

let successCount = 0;
let failureCount = 0;

let refreshing = false;

let timers = [];

function updateCacheState() {
    document.getElementById("cacheState").textContent =
        JSON.stringify(cache, null, 2);
}

updateCacheState();

function readCache(countRequest = true) {
    const dropdown =
        document.getElementById("countryDropdown");

    dropdown.replaceChildren();

    if (cache.length === 0) {
        dropdown.disabled = true;

        if (countRequest) {
            failureCount++;
            log("READER: Empty cache encountered.");
        }

    } else {
        dropdown.disabled = false;

        cache.forEach(country => {
            const option = document.createElement("option");

            option.value = country;
            option.textContent = country;

            dropdown.appendChild(option);
        });

        if (countRequest) {
            successCount++;
            log(`READER: Received ${cache.length} options.`);
        }
    }

    updateStats();
}

function refreshCacheBuggy() {
    cache.length = 0;

    log("WRITER: Existing cache cleared.");
    updateCacheState();

    timers.push(setTimeout(() => {
        cache.push(...database);

        log("WRITER: Cache repopulated.");
        finishRefresh();

    }, 2000));
}

function refreshCacheFixed() {
    log("WRITER: Preparing new cache.");

    timers.push(setTimeout(() => {
        const temporaryCache = [...database];

        cache = temporaryCache;

        log("WRITER: New cache published.");
        finishRefresh();

    }, 2000));
}

function refreshCache() {
    if (refreshing) return;

    refreshing = true;

    document.getElementById("refreshBtn").disabled = true;
    document.getElementById("mode").disabled = true;

    const mode = document.getElementById("mode").value;

    if (mode === "buggy") {
        refreshCacheBuggy();
    } else {
        refreshCacheFixed();
    }

    timers.push(setTimeout(() => {
        readCache(true);
    }, 1000));
}

function finishRefresh() {
    refreshing = false;

    document.getElementById("refreshBtn").disabled = false;
    document.getElementById("mode").disabled = false;

    updateCacheState();
    readCache(false);
}

function resetExperiment() {
    timers.forEach(timer => clearTimeout(timer));
    timers = [];

    cache = [...database];

    successCount = 0;
    failureCount = 0;
    refreshing = false;

    document.getElementById("logs").replaceChildren();

    document.getElementById("refreshBtn").disabled = false;
    document.getElementById("mode").disabled = false;

    updateCacheState();
    readCache(false);

    log("Experiment reset.");
}

document.getElementById("refreshBtn")
    .addEventListener("click", refreshCache);

document.getElementById("readBtn")
    .addEventListener("click", () => readCache(true));

document.getElementById("resetBtn")
    .addEventListener("click", resetExperiment);

updateCacheState();
readCache(false);

function log(message) {
    const time = new Date().toLocaleTimeString();

    const entry = document.createElement("div");

    entry.textContent = `[${time}] ${message}`;

    document.getElementById("logs").prepend(entry);
}

function updateStats() {
    document.getElementById("successCount").textContent =
        successCount;

    document.getElementById("failureCount").textContent =
        failureCount;
}

////this represents an incoming request that needs dropdown options from the cache
//function readCache() {
//    console.log("Reader:", cache);
//}
//
//function refreshCacheBuggy() {
//    cache.length = 0;
//    console.log("Writer: Cache cleared");
//
//    setTimeout(() => {
//        cache.push(...database);
//        console.log("Writer: Cache repopulated");
//    }, 2000); //i have deliberately introduced a delay to simulate the time taken by a db query
//}
//
//refreshCacheBuggy();
//
//setTimeout(readCache, 1000);