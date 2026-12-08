import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdArrowOutward, MdClose, MdPlayArrow } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  link?: string;
  youtubeId?: string;
  videoTitle?: string;
}

const WorkImage = ({ image, alt, link, youtubeId, videoTitle }: Props) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    // Save/restore overflowY specifically: initialFX enables page scroll via
    // body.style.overflowY, which the `overflow` shorthand would wipe out.
    const prevOverflowY = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflowY = prevOverflowY;
    };
  }, [open]);

  if (youtubeId) {
    return (
      <div className="work-image">
        <button
          type="button"
          className="work-image-in work-video-trigger"
          onClick={() => setOpen(true)}
          aria-label={`Play video: ${videoTitle ?? alt ?? "project walkthrough"}`}
          data-cursor="disable"
        >
          <img src={image} alt={alt} />
          <span className="work-play">
            <MdPlayArrow />
          </span>
          <span className="work-video-label">Watch walkthrough</span>
        </button>
        {open &&
          createPortal(
            <div
              className="work-video-modal"
              role="dialog"
              aria-modal="true"
              aria-label={videoTitle ?? alt}
              onClick={() => setOpen(false)}
              data-lenis-prevent
            >
              <div
                className="work-video-frame"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="work-video-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close video"
                  autoFocus
                >
                  <MdClose />
                </button>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={videoTitle ?? alt ?? "Project video"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>,
            document.body
          )}
      </div>
    );
  }

  if (!link) {
    return (
      <div className="work-image">
        <div className="work-image-in">
          <img src={image} alt={alt} />
        </div>
      </div>
    );
  }

  return (
    <div className="work-image">
      <a
        className="work-image-in"
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="disable"
      >
        {link && (
          <div className="work-link">
            <MdArrowOutward />
          </div>
        )}
        <img src={image} alt={alt} />
      </a>
    </div>
  );
};

export default WorkImage;
