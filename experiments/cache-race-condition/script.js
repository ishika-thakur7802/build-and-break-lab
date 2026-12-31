//mock db
const database = ["India", "Japan", "Indonesia"];
//initialise the cache
let cache = [...database];


function updateCacheState() {
    document.getElementById("cacheState").textContent =
        JSON.stringify(cache, null, 2);
}

updateCacheState();

function readCache() {
    const dropdown =
        document.getElementById("countryDropdown");

    dropdown.replaceChildren();

    cache.forEach(country => {
        const option = document.createElement("option");

        option.value = country;
        option.textContent = country;

        dropdown.appendChild(option);
    });
}

function refreshCacheBuggy() {
    cache.length = 0;

    log("WRITER: Existing cache cleared.");
    updateCacheState();

    setTimeout(() => {
        cache.push(...database);

        log("WRITER: Cache repopulated.");
        updateCacheState();
        readCache();

    }, 2000);
}

function refreshCacheFixed() {
    log("WRITER: Preparing new cache.");

    setTimeout(() => {
        const temporaryCache = [...database];

        cache = temporaryCache;

        log("WRITER: New cache published.");
        updateCacheState();
        readCache();

    }, 2000);
}

function refreshCache() {
    const mode = document.getElementById("mode").value;

    if (mode === "buggy") {
        refreshCacheBuggy();
    } else {
        refreshCacheFixed();
    }
}
document.getElementById("refreshBtn")
    .addEventListener("click", refreshCache);

document.getElementById("readBtn")
    .addEventListener("click", readCache);

updateCacheState();
readCache();

function log(message) {
    const time = new Date().toLocaleTimeString();

    const entry = document.createElement("div");

    entry.textContent = `[${time}] ${message}`;

    document.getElementById("logs").prepend(entry);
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
