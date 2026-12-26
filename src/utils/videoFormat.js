/**
 * Detect browsers that require HEVC-with-Alpha (.mov) instead of VP9-with-Alpha (.webm)
 * to render transparent video backgrounds without a black box:
 * - Every browser on iOS/iPadOS (Safari, Chrome, Google app, Edge, Firefox) uses WebKit.
 * - macOS Safari does not render VP9 alpha transparency cleanly.
 */
export function prefersHevcAlpha() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  const isIOS =
    /iP(hone|ad|od)/i.test(ua) ||
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  if (isIOS) return true;

  const isSafari =
    /Safari/i.test(ua) &&
    !/Chrome|Chromium|Edg|OPR|Firefox|FxiOS|CriOS/i.test(ua);
  return isSafari;
}

/**
 * Pick the transparent video URL best supported by the current browser.
 */
export function pickTransparentVideo(webmSrc, hevcMovSrc) {
  return prefersHevcAlpha() ? hevcMovSrc : webmSrc;
}
