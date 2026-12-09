"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Lottie } from "lottie-react";

export default function CinematicPreloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [animationFailed, setAnimationFailed] = useState(false);

  useEffect(() => {
    setVisible(true);
    setAnimationFailed(false);

    document.documentElement.classList.add("rr-preloader-active");
    document.body.classList.add("rr-preloader-active");

    const timer = window.setTimeout(() => {
      setVisible(false);
      document.documentElement.classList.remove("rr-preloader-active");
      document.body.classList.remove("rr-preloader-active");
    }, 1000);

    return () => {
      window.clearTimeout(timer);
      document.documentElement.classList.remove("rr-preloader-active");
      document.body.classList.remove("rr-preloader-active");
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="rr-preloader rr-preloader--quick" role="status"
      aria-label="Loading Redefine Realtors">
      <div className="rr-preloader__content">
        <div className="rr-preloader__animation">
          {!animationFailed ? (
            <Lottie
              src="/animations/redefine-preloader.json"
              autoplay
              loop
              speed={10}
              onError={() => setAnimationFailed(true)}
            />
          ) : (
            <div className="rr-preloader__fallback-mark">R</div>
          )}
        </div>

        <div className="rr-preloader__brand">
          <span className="rr-preloader__name">REDEFINE REALTORS</span>
          <span className="rr-preloader__tagline">
            A more considered way to find your place.
          </span>
        </div>
      </div>
    </div>
  );
}
