import { useEffect, useRef, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";
import BrandMark from "./BrandMark";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [displayPercent, setDisplayPercent] = useState(0);
  const displayPercentRef = useRef(0);
  const completionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const welcomeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (percent < 100) {
      displayPercentRef.current = percent;
      setDisplayPercent(percent);
      return;
    }

    const startTime = performance.now();
    const startPercent = displayPercentRef.current;
    let animationFrame = 0;
    const animateProgress = (time: number) => {
      const progress = Math.min((time - startTime) / 1500, 1);
      const nextPercent = Math.round(
        startPercent + (100 - startPercent) * progress
      );
      displayPercentRef.current = nextPercent;
      setDisplayPercent(nextPercent);
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animateProgress);
      }
    };
    animationFrame = requestAnimationFrame(animateProgress);

    return () => cancelAnimationFrame(animationFrame);
  }, [percent]);

  useEffect(() => {
    if (displayPercent < 100) return;
    completionTimer.current = setTimeout(() => {
      setLoaded(true);
      welcomeTimer.current = setTimeout(() => {
        setIsLoaded(true);
      }, 800);
    }, 400);

    return () => {
      if (completionTimer.current) clearTimeout(completionTimer.current);
      if (welcomeTimer.current) clearTimeout(welcomeTimer.current);
    };
  }, [displayPercent]);

  useEffect(() => {
    import("./utils/initialFX").then((module) => {
      if (isLoaded) {
        setClicked(true);
        setTimeout(() => {
          if (module.initialFX) {
            module.initialFX();
          }
          setIsLoading(false);
        }, 250);
      }
    });
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a
          href={import.meta.env.BASE_URL}
          className="loader-title"
          data-cursor="disable"
          aria-label="Pavan Kumar home"
        >
          <BrandMark />
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>Data Engineering</span>
            <span>Applied AI Systems</span>
            <span>From Trusted Data to Production AI</span>
            <span>Data Engineering</span>
            <span>Applied AI Systems</span>
            <span>From Trusted Data to Production AI</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                Loading <span>{displayPercent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;
  const updateLoading = (value: number) => {
    percent = Math.min(100, Math.max(0, value));
    setLoading(percent);
  };

  let interval = setInterval(() => {
    if (percent <= 50) {
      const rand = Math.round(Math.random() * 5);
      updateLoading(percent + rand);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        updateLoading(percent + Math.round(Math.random()));
        if (percent > 91) {
          clearInterval(interval);
        }
      }, 2000);
    }
  }, 100);

  function clear() {
    clearInterval(interval);
    updateLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      if (percent >= 100) {
        resolve(percent);
        return;
      }
      interval = setInterval(() => {
        if (percent < 100) {
          updateLoading(percent + 1);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }
  function cancel() {
    clearInterval(interval);
  }
  return { loaded, percent, clear, cancel };
};
