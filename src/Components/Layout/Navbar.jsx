import React, { useEffect, useState } from "react";
import { NAV_LINKS, PERSONAL_INFO } from "../../utilities/constants";
import { scrollToSection, useScrollSpy } from "../../Hooks/useScrollSpy";
import { Code, Menu, X } from "lucide-react";
import DarkLightMood from "../DarkLightToggol/DarkLightMood";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScroolled, setIsScrolled] = useState(false);
  const activeSection = useScrollSpy(NAV_LINKS.map((link) => link.id));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMenuOpen(false);
  };
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-1000 w-full py-4 transition-all duration-300 shadow shadow-primary/20 dark:shadow-none  ${isScroolled ? "bg-black/30 backdrop-blur-lg" : "bg-transparent"}`}
      style={{ transform: "translate3d(0,0,0)" }}
    >
      <div className="max-w-330 mx-auto px-5">
        <div className="flex items-center justify-between">
          {/* LOGO */}
          <div className="flex items-center gap-4">
            <Code className="w-6 h-6 text-primary"></Code>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-2xl font-bold bg-linear-to-r from-primary via-primary/50 to-primary/30 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
              aria-label="home"
            >
              {PERSONAL_INFO.name.slice(0, 5)}
            </button>
          </div>
          {/* Desktop navigations */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-base font-medium transition-all duration-300 ${activeSection === link.id ? "text-primary dark:text-white" : "text-black dark:text-white/70 hover:text-primary dark:hover:text-white"}`}
              >
                {link.label}
              </button>
            ))}
          </nav>
          {/* Hire Me Button for Large Device */}
          <div className="hidden md:flex items-center justify-center gap-2">
            <button
              onClick={() => handleNavClick("contact")}
              className="px-4 py-2 bg-linear-to-r from-primary/10 via-primary/15 to-primary/20 dark:bg-white text-[#212121] font-medium text-base
                 rounded-[17px] border border-primary/20 dark:border-none hover:bg-primary/30 dark:hover:bg-white/90 transition-all duration-300"
            >
              Hire Me
            </button>
            
                   <DarkLightMood></DarkLightMood>
  
          
          </div>
          {/* Mobile Menu Button*/}
          <div className="md:hidden flex gap-1 items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-4 text-primary hover:text-primary/80 transition-colors"
              aria-label="menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6"></X>
              ) : (
                <Menu className="w-6 h-6"></Menu>
              )}
            </button>
            <div className="md:hidden">
              <DarkLightMood ></DarkLightMood>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? "max-h-97.5 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="bg-black/95 backdrop-blur-lg border-t border-white/10 px-5 py-6 space-y-3">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${activeSection === link.id ? "text-white bg-white/10" : "text-white/70 hover:text-white hover:bg-white/50"}`}
            >
              {link.label}
            </button>
          ))}
          {/* Hire Me button */}
          <button
            onClick={() => handleNavClick("contact")}
            className="w-full px-7 py-3.5 bg-white text-[#212121] font-medium text-base rounded-[17px] border border-primary hover:bg-white/90 transition-all duration-300 mt-2"
          >
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
