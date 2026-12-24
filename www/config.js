// The game's own settings: name, store links and the IDs of its ad, purchase and server accounts.
// An empty value turns that service off: no ads, no purchases, no server (statistics, backup, update check).
// Fill these in once the game's own App Store / Google Play / AdMob / RevenueCat accounts exist.
// Never put Hookly's IDs here: this is a separate app.
window.GAME_CONFIG = {
  NAME: 'Sürü Avı',                // shown in the menu, loading screen and settings
  IOS_APP_ID: '',                  // App Store numeric ID, for the update prompt
  ANDROID_ID: 'com.mrtunahan.suruavi',  // package ID (same as capacitor.config.json; cannot change after release)
  PRIVACY_URL: '',                 // privacy policy page (required by the stores before release)
  API_SERVER: '',                  // statistics, error reports, update check, cloud backup
  ADMOB_IOS: { interstitial:'', reward:'' },
  ADMOB_ANDROID: { interstitial:'', reward:'' },
  REVENUECAT_IOS: '',
  REVENUECAT_ANDROID: ''
};
