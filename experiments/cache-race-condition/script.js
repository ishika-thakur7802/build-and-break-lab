//mock db
const database = ["India", "Japan", "Indonesia"];
//initialise the cache
let cache = [...database];


function updateCacheState() {
    document.getElementById("cacheState").textContent =
        JSON.stringify(cache, null, 2);
}

updateCacheState();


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
