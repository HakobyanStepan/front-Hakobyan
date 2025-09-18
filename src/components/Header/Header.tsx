import { useRef, useState, useEffect } from "react";
import { Nav } from "./Nav";
import { MobileMenu } from "./MobileMenu";
import { Search } from "../Search";

export const Header = ({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
}) => {
  const headerTopRef = useRef<HTMLDivElement | null>(null);
  const [isStickyActive, setIsStickyActive] = useState(false);
  const [isNavHidden, setIsNavHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const headerTopEl = headerTopRef.current;

    const updateStickyTopVar = () => {
      const topHeight = headerTopEl
        ? headerTopEl.getBoundingClientRect().height
        : 0;
      document.documentElement.style.setProperty(
        "--sticky-top",
        `${topHeight}px`
      );
    };
    updateStickyTopVar();
    window.addEventListener("resize", updateStickyTopVar);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const topHeight = headerTopEl
        ? headerTopEl.getBoundingClientRect().height
        : 0;
      setIsStickyActive(scrollY > topHeight);
      setIsNavHidden(scrollY > topHeight + 200);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", updateStickyTopVar);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-top" ref={headerTopRef}>
        <div className="container header-top-inner">
          <button
            className="mobile-hamburger"
            onClick={() => setIsMobileMenuOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
          <div className="logo">Logotype</div>
          <Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        </div>
      </div>

      <Nav isStickyActive={isStickyActive} isNavHidden={isNavHidden} />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
};
