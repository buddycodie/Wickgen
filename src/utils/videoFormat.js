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

/**
 * Reliably preload, trigger, retry, and reset scroll-activated videos across
 * desktop browsers and every iOS/iPadOS WebKit browser (Safari, Chrome, Google app).
 */
export function observeShowcaseVideo(videoEl, playedRef) {
  if (!videoEl || typeof IntersectionObserver === "undefined") {
    return () => {};
  }

  // Ensure muted + inline flags exist directly on the DOM node before Safari checks autoplay
  videoEl.muted = true;
  videoEl.defaultMuted = true;
  videoEl.playsInline = true;
  videoEl.setAttribute("muted", "");
  videoEl.setAttribute("playsinline", "");
  videoEl.setAttribute("webkit-playsinline", "");

  let isInView = false;
  let shouldRestart = false;
  let hasRequestedLoad = false;
  let playAttemptInFlight = false;

  const attemptPlay = () => {
    if (!isInView || playedRef.current || playAttemptInFlight) return;

    if (videoEl.readyState === 0) {
      if (!hasRequestedLoad) {
        hasRequestedLoad = true;
        videoEl.load();
      }
      return;
    }

    if (shouldRestart) {
      shouldRestart = false;
      try {
        videoEl.currentTime = 0;
      } catch {
        // Ignore seek errors before full decode on iOS Safari
      }
    }

    playAttemptInFlight = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          playAttemptInFlight = false;
          playedRef.current = true;
        })
        .catch(() => {
          playAttemptInFlight = false;
          // Will retry on canplay / next touch gesture / next intersection
        });
    } else {
      playAttemptInFlight = false;
      playedRef.current = true;
    }
  };

  const handleReady = () => {
    if (isInView && !playedRef.current) {
      attemptPlay();
    }
  };

  // Fallback for strict iOS Safari / Low Power Mode: retry playback on next user touch
  const handleUserGesture = () => {
    if (isInView && !playedRef.current && videoEl.paused) {
      attemptPlay();
    }
  };

  videoEl.addEventListener("loadedmetadata", handleReady);
  videoEl.addEventListener("loadeddata", handleReady);
  videoEl.addEventListener("canplay", handleReady);
  window.addEventListener("touchstart", handleUserGesture, { passive: true });
  window.addEventListener("click", handleUserGesture, { passive: true });

  // Pre-buffer shortly before the section enters the viewport
  const preloadObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && videoEl.readyState === 0 && !hasRequestedLoad) {
        hasRequestedLoad = true;
        videoEl.load();
      }
    },
    { rootMargin: "450px 0px", threshold: 0 }
  );

  // Trigger playback when entering view; rewind cleanly when leaving
  const playObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
        isInView = true;
        attemptPlay();
      } else if (!entry.isIntersecting) {
        isInView = false;
        playedRef.current = false;
        playAttemptInFlight = false;
        shouldRestart = true;
        videoEl.pause();
      }
    },
    { threshold: [0, 0.15] }
  );

  preloadObserver.observe(videoEl);
  playObserver.observe(videoEl);

  return () => {
    preloadObserver.disconnect();
    playObserver.disconnect();
    videoEl.removeEventListener("loadedmetadata", handleReady);
    videoEl.removeEventListener("loadeddata", handleReady);
    videoEl.removeEventListener("canplay", handleReady);
    window.removeEventListener("touchstart", handleUserGesture);
    window.removeEventListener("click", handleUserGesture);
  };
}
