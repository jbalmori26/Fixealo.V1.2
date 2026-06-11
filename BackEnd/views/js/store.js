const STORE_KEY = 'fixealo_ads';
function getAds() {
    const ads = localStorage.getItem(STORE_KEY);
    return ads ? JSON.parse(ads) : [];
}
function saveAd(ad) {
    const ads = getAds();
    // Add a timestamp to order by publication time
    ad.timestamp = new Date().getTime();
    ads.push(ad);
    localStorage.setItem(STORE_KEY, JSON.stringify(ads));
}
// Ensure it's available globally
window.getAds = getAds;
window.saveAd = saveAd;