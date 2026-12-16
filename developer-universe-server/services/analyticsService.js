import * as repo from '../repositories/analyticsRepository.js';
import { deviceType, refHost } from '../utils/device.js';
// Privacy: only the path, referrer hostname and a coarse device class are stored. No IP, no user agent, no cookies.
export const recordPageView = (path, referrer, userAgent) => repo.record(path, referrer ? refHost(referrer) : null, deviceType(userAgent));
export const overview = () => repo.overview();
export const pages = () => repo.pages();
export const recent = () => repo.recent();
