import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (
      !cursor ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine) and (min-width: 600px)"
      ).matches
    ) {
      return;
    }

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.16,
      ease: "power3.out",
    });
    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.16,
      ease: "power3.out",
    });
    let hasMoved = false;

    const handleMouseMove = (event: MouseEvent) => {
      if (!hasMoved) {
        gsap.set(cursor, { x: event.clientX, y: event.clientY });
        hasMoved = true;
      } else {
        moveX(event.clientX);
        moveY(event.clientY);
      }
      cursor.classList.add("cursor-visible");
    };

    const handleMouseEnter = (event: MouseEvent) => {
      const target = event.currentTarget as HTMLElement;
      cursor.classList.toggle("cursor-icons", target.dataset.cursor === "icons");
      cursor.classList.toggle(
        "cursor-disable",
        target.dataset.cursor === "disable"
      );
    };

    const handleMouseLeave = (event: MouseEvent) => {
      const target = event.currentTarget as HTMLElement;
      if (target.dataset.cursor === "icons") {
        cursor.classList.remove("cursor-icons");
      }
      if (target.dataset.cursor === "disable") {
        cursor.classList.remove("cursor-disable");
      }
    };

    const handleDocumentLeave = () =>
      cursor.classList.remove("cursor-visible");
    const elements = document.querySelectorAll<HTMLElement>("[data-cursor]");

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleDocumentLeave);
    elements.forEach((element) => {
      element.addEventListener("mouseenter", handleMouseEnter);
      element.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleDocumentLeave);
      elements.forEach((element) => {
        element.removeEventListener("mouseenter", handleMouseEnter);
        element.removeEventListener("mouseleave", handleMouseLeave);
      });
      gsap.killTweensOf(cursor);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef} aria-hidden="true" />;
};

export default Cursor;
