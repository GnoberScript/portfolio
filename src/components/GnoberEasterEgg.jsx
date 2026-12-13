import { useEffect, useState } from "react";
import "../styles/gnober-easter-egg.css";

const SECRET = "gnober";
const KEY_GAP_MS = 1600;
const APPEARANCE_MS = 2800;

function isEditable(target) {
  if (!(target instanceof Element)) return false;
  return (
    target.isContentEditable ||
    Boolean(
      target.closest(
        'input, textarea, select, [role="textbox"], [role="searchbox"], [role="combobox"], [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]',
      ),
    )
  );
}

export default function GnoberEasterEgg() {
  const [appearance, setAppearance] = useState(0);

  useEffect(() => {
    let buffer = "";
    let lastKeyAt = 0;
    let serial = 0;
    let hideTimer = 0;

    const resetBuffer = () => {
      buffer = "";
      lastKeyAt = 0;
    };
    const onKeyDown = (event) => {
      if (event.repeat) return;
      if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.isComposing ||
        isEditable(event.target) ||
        !/^[a-z]$/i.test(event.key)
      ) {
        resetBuffer();
        return;
      }

      const now = performance.now();
      if (now - lastKeyAt > KEY_GAP_MS) buffer = "";
      lastKeyAt = now;
      buffer = (buffer + event.key.toLowerCase()).slice(-SECRET.length);
      if (buffer !== SECRET) return;

      resetBuffer();
      window.clearTimeout(hideTimer);
      setAppearance(++serial);
      hideTimer = window.setTimeout(() => setAppearance(0), APPEARANCE_MS);
    };
    const onFocusIn = (event) => {
      if (isEditable(event.target)) resetBuffer();
    };
    const onVisibilityChange = () => {
      if (document.hidden) resetBuffer();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("blur", resetBuffer);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearTimeout(hideTimer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("blur", resetBuffer);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <>
      <span
        className="gnober-egg-status"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {appearance ? "Easter egg unlocked." : ""}
      </span>
      {appearance > 0 && (
        <div className="gnober-egg" key={appearance} aria-hidden="true">
          <div className="gnober-bot">
            <span className="gnober-antenna">
              <i />
            </span>
            <span className="gnober-arm gnober-arm-left">
              <i />
            </span>
            <span className="gnober-arm gnober-arm-right">
              <i />
            </span>
            <span className="gnober-chip-pins gnober-chip-pins-left" />
            <span className="gnober-chip-pins gnober-chip-pins-right" />
            <div className="gnober-chip-body">
              <div className="gnober-bot-visor">
                <i />
                <i />
              </div>
              <span className="gnober-bot-smile" />
              <span className="gnober-bot-label">GNOBER</span>
              <span className="gnober-power-line" />
            </div>
            <span className="gnober-foot gnober-foot-left" />
            <span className="gnober-foot gnober-foot-right" />
          </div>
          <span className="gnober-egg-shadow" />
        </div>
      )}
    </>
  );
}
