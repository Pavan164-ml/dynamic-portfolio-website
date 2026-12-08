import { lazy, Suspense, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import PortfolioOffer from "./PortfolioOffer";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import Highlights from "./Highlights";
import setSplitText, { cleanupSplitText } from "./utils/splitText";
import { cleanupGsapScroll, setAllTimeline } from "./utils/GsapScroll";

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = () => {
  // Start false so the prerendered HTML and first client render match;
  // the resize handler below sets the real value right after mount.
  const [isDesktopView, setIsDesktopView] = useState<boolean>(false);

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
      cleanupGsapScroll();
      setAllTimeline();
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
      cleanupSplitText();
      cleanupGsapScroll();
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing />
            <About />
            <WhatIDo />
            <Career />
            <Work />
            <Highlights />
            {isDesktopView && (
              <Suspense fallback={<div>Loading....</div>}>
                <TechStack />
              </Suspense>
            )}
            <PortfolioOffer />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
