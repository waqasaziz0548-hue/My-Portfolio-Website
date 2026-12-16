export function deviceType(ua = '') {
  if (/bot|crawl|spider|slurp|headless|lighthouse/i.test(ua)) return 'other';
  if (/ipad|tablet|kindle|silk/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))) return 'tablet';
  if (/mobi|iphone|ipod|android/i.test(ua)) return 'mobile';
  return 'desktop';
}
export function refHost(ref) { try { return new URL(ref).hostname.slice(0, 200) || null; } catch { return null; } }
