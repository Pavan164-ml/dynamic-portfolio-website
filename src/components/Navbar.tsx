import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import BrandMark from "./BrandMark";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);
export let smoother: any = null;

const Navbar = () => {
  useEffect(() => {
    // ScrollSmoother not available without gsap-trial license
    // smoother = ScrollSmoother.create({
    //   wrapper: "#smooth-wrapper",
    //   content: "#smooth-content",
    //   smooth: 1.7,
    //   speed: 1.7,
    //   effects: true,
    //   autoResize: true,
    //   ignoreMobileResize: true,
    // });

    // smoother.scrollTop(0);
    // smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    const handleClick = (e: MouseEvent) => {
      if (window.innerWidth > 1024) {
        e.preventDefault();
        const elem = e.currentTarget as HTMLAnchorElement;
        const section = elem.getAttribute("data-href");
        // smoother.scrollTo(section, true, "top top");
        if (section) {
          document.querySelector(section)?.scrollIntoView({ behavior: "smooth" });
        }
      }
    };
    const handleResize = () => {
      // ScrollSmoother.refresh(true);
      ScrollTrigger.refresh();
    };
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", handleClick);
    });
    window.addEventListener("resize", handleResize);
    return () => {
      links.forEach((elem) => {
        const element = elem as HTMLAnchorElement;
        element.removeEventListener("click", handleClick);
      });
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <>
      <header className="header">
        <a
          href={import.meta.env.BASE_URL}
          className="navbar-title"
          data-cursor="disable"
          aria-label="Pavan Kumar home"
        >
          <BrandMark />
        </a>
        <a
          href="mailto:pavanram2000@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          pavanram2000@gmail.com
        </a>
        <nav className="header-nav" aria-label="Main navigation">
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
        </nav>
      </header>

      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
