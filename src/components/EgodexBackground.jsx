import { useEffect, useRef, useState } from "react";
import "../styles/egodex-background.css";

function Chip() {
  const [interactive, setInteractive] = useState(false);
  const [powered, setPowered] = useState(false);
  const powerTimer = useRef(null);

  useEffect(() => {
    const wideScreen = window.matchMedia("(min-width: 1280px)");
    const resetPower = () => {
      window.clearTimeout(powerTimer.current);
      setPowered(false);
    };
    const updateScreen = () => {
      setInteractive(wideScreen.matches);
      if (!wideScreen.matches) resetPower();
    };
    const onVisibilityChange = () => {
      if (document.hidden) resetPower();
    };

    updateScreen();
    wideScreen.addEventListener("change", updateScreen);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearTimeout(powerTimer.current);
      wideScreen.removeEventListener("change", updateScreen);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const lightCircuits = () => {
    window.clearTimeout(powerTimer.current);
    setPowered(true);
    powerTimer.current = window.setTimeout(() => setPowered(false), 1600);
  };

  const artwork = (
    <span className="eg-chip" aria-hidden="true">
      <span className="eg-chip-face eg-chip-front">
        <span className="eg-chip-die">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="eg-chip-trace eg-chip-trace-one" />
        <span className="eg-chip-trace eg-chip-trace-two" />
      </span>
      <span className="eg-chip-face eg-chip-back" />
      <span className="eg-chip-face eg-chip-edge-right" />
      <span className="eg-chip-face eg-chip-edge-bottom" />
      <span className="eg-chip-pins eg-chip-pins-top" />
      <span className="eg-chip-pins eg-chip-pins-bottom" />
      <span className="eg-chip-pins eg-chip-pins-left" />
      <span className="eg-chip-pins eg-chip-pins-right" />
    </span>
  );

  if (!interactive) return artwork;

  return (
    <button
      className="eg-chip-trigger"
      type="button"
      aria-label="Light up microchip circuits"
      title="Light up microchip circuits"
      data-powered={powered}
      onClick={lightCircuits}
    >
      <span className="eg-chip-artwork" aria-hidden="true">
        {artwork}
      </span>
    </button>
  );
}

function Computer() {
  return (
    <div className="eg-computer">
      <div className="eg-monitor">
        <div className="eg-monitor-screen">
          <div className="eg-monitor-window">
            <span />
            <span />
            <span />
          </div>
          <div className="eg-monitor-graph">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="eg-monitor-side" />
        <div className="eg-monitor-bottom" />
        <div className="eg-monitor-neck" />
        <div className="eg-monitor-foot" />
      </div>
      <div className="eg-keyboard">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function NeuralCore() {
  return (
    <div className="eg-neural">
      <div className="eg-neural-ring eg-neural-ring-one" />
      <div className="eg-neural-ring eg-neural-ring-two" />
      <div className="eg-neural-ring eg-neural-ring-three" />
      <svg className="eg-neural-network" viewBox="0 0 200 200" fill="none">
        <path d="M35 65 81 34l65 23 22 66-48 46-67-24-18-80Zm0 0 71 26 40-34M81 34l25 57 62 32M53 145l53-54 14 78M35 65l18 80 93-88M81 34l39 135 48-46" />
        {[
          [35, 65],
          [81, 34],
          [146, 57],
          [168, 123],
          [120, 169],
          [53, 145],
          [106, 91],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
        ))}
      </svg>
      <span className="eg-neural-core">AI</span>
    </div>
  );
}

export default function EgodexBackground() {
  const sceneRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const glow = glowRef.current;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let initialized = false;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const cancelFrame = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
    };
    const hideGlow = () => {
      scene.classList.remove("eg-bg--cursor-visible");
      initialized = false;
      cancelFrame();
    };
    const updateGlow = () => {
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      glow.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.3) {
        frame = window.requestAnimationFrame(updateGlow);
      } else {
        frame = 0;
      }
    };
    const onPointerMove = (event) => {
      if (!finePointer.matches || reducedMotion.matches || document.hidden)
        return;
      if (
        event.pointerType &&
        event.pointerType !== "mouse" &&
        event.pointerType !== "pen"
      )
        return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        initialized = true;
      }
      scene.classList.add("eg-bg--cursor-visible");
      if (!frame) frame = window.requestAnimationFrame(updateGlow);
    };
    const onVisibilityChange = () => {
      scene.classList.toggle("eg-bg--paused", document.hidden);
      if (document.hidden) hideGlow();
    };
    const onPreferenceChange = () => hideGlow();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", hideGlow);
    window.addEventListener("blur", hideGlow);
    document.addEventListener("visibilitychange", onVisibilityChange);
    finePointer.addEventListener("change", onPreferenceChange);
    reducedMotion.addEventListener("change", onPreferenceChange);
    onVisibilityChange();

    return () => {
      cancelFrame();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", hideGlow);
      window.removeEventListener("blur", hideGlow);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      finePointer.removeEventListener("change", onPreferenceChange);
      reducedMotion.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return (
    <div className="eg-bg" ref={sceneRef}>
      <div className="eg-bg-ambient" aria-hidden="true" />
      <div className="eg-bg-bokeh" ref={glowRef} aria-hidden="true" />
      <div className="eg-object eg-object-chip">
        <div className="eg-object-float">
          <Chip />
        </div>
      </div>
      <div className="eg-object eg-object-computer" aria-hidden="true">
        <div className="eg-object-float">
          <Computer />
        </div>
      </div>
      <div className="eg-object eg-object-neural" aria-hidden="true">
        <div className="eg-object-float">
          <NeuralCore />
        </div>
      </div>
      <div className="eg-object eg-object-chip-small">
        <div className="eg-object-float">
          <Chip />
        </div>
      </div>
      <div className="eg-object eg-object-cube" aria-hidden="true">
        <div className="eg-object-float">
          <div className="eg-data-cube">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}
