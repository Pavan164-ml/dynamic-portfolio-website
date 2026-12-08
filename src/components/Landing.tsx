import { useEffect, useRef } from "react";
import portraitImage from "../assets/portfolio image blend.png";
import { useLoading } from "../context/LoadingProvider";
import "./styles/Landing.css";

const Landing = () => {
  const { setLoading } = useLoading();

  const handlePortraitLoad = () => setLoading(100);
  const handlePortraitError = () => {
    console.error("Failed to load the hero portrait.");
    setLoading(100);
  };
  const portraitRef = useRef<HTMLImageElement>(null);

  // With prerendered HTML the image can finish loading before React
  // hydrates, so onLoad never fires. Catch that case here.
  useEffect(() => {
    const img = portraitRef.current;
    if (img?.complete) {
      setLoading(100);
    }
  }, [setLoading]);

  return (
    <section className="landing-section" id="landingDiv">
      <div className="landing-hero">
        <div className="landing-copy">
          <p className="landing-eyebrow">Data Engineering · Applied AI</p>
          <h1 className="landing-name">
            Pavan{" "}
            <span>Kumar</span>
          </h1>
          <p className="landing-role">
            <span>Data Engineer</span> building <span>applied AI</span> systems
          </p>
          <p className="landing-info-copy">
            I build reliable data platforms and practical AI systems, from clean
            pipelines to production-ready applications.
          </p>
          <div className="landing-actions">
            <a className="landing-action-primary" href="#work">
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a className="landing-action-secondary" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <figure className="landing-visual">
          <div className="landing-avatar-frame">
            <img
              ref={portraitRef}
              className="landing-portrait"
              src={portraitImage}
              alt="Portrait of Pavan Kumar"
              loading="eager"
              decoding="async"
              onLoad={handlePortraitLoad}
              onError={handlePortraitError}
            />
            <div className="landing-photo-label" aria-hidden="true">
              <span>DATA ENGINEER</span>
              <span className="landing-photo-divider">/</span>
              <span>APPLIED AI</span>
            </div>
          </div>
          <figcaption className="landing-visual-caption">
            <span aria-hidden="true" />
            Bengaluru, India
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Landing;
