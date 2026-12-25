import React from "react";
import { BsGithub, BsTwitter } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";
import FadeIn from "../Animations/FadeIn";
import {
  NAV_LINKS,
  PERSONAL_INFO,
  SOCIAL_LINKS,
} from "../../utilities/constants";
import { Heart, Mail, MapPin } from "lucide-react";
import { scrollToSection } from "../../Hooks/useScrollSpy";

const Footer = () => {
  const socialIcons = {
    github: BsGithub,
    linkedin: LiaLinkedin,
    twitter: BsTwitter,
    facebook: FaFacebook,
  };
  return (
    <footer className="relative overflow-hidden border-t border-primary/25 dark:border-white/10">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto z-10 px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <FadeIn delay={0}>
            <div>
              <h3 className="text-3xl font-bold bg-linear-to-r  from-primary/80 via-primary/10 to-primary/50 bg-clip-text text-transparent mb-4">
                {PERSONAL_INFO.name.slice(0, 5)}
              </h3>
              <p className="text-black/70 dark:text-white/60 text-base mb-6 leading-relaxed">
                {PERSONAL_INFO.tagline}
              </p>
              <div className="space-y-3">
                <a
                  href={`mailto: ${PERSONAL_INFO.email}`}
                  className="group flex items-center gap-3 p-3 bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 rounded-xl hover:bg-primary/10 dark:hover:bg-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="p-2 bg-white dark:bg-primary/10 rounded-lg">
                    <Mail className="w-4 h-4 text-black
                    dark:text-primary"></Mail>
                  </div>
                  <span className="text-black/70 dark:text-white/70 text-base group-hover:text-black dark:group-hover:text-white transition-colors">
                    {PERSONAL_INFO.email}
                  </span>
                </a>
                <div className="flex items-center gap-3 p-3 bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 rounded-xl">
                  <div className="p-2 bg-white dark:bg-primary/10 rounded-lg">
                    <MapPin className="w-4 h-4 text-black
                    dark:text-primary"></MapPin>
                  </div>
                  <span className="text-black/70 dark:text-white/70 text-base">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
          {/* Quick Links */}
          <FadeIn delay={100}>
            <div className="md:flex items-center justify-center">
                <div>
              <h4 className="text-black dark:text-white font-semibold mb-6 text-lg">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="group flex items-center gap-2 text-black/70 dark:text-white/60 hover:text-black dark:hover:text-primary transition-all duration-300"
                    >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 dark:bg-white/30 group-hover:bg-black group-hover:w-2 dark:group-hover:bg-primary dark:group-hover:w-2 transition-all duration-300"></div>
                    <span className="text-base">{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </FadeIn>
          {/* Connetc With Me */}
          <FadeIn delay={200}>
            <div>
              <h4 className="text-black dark:text-white font-semibold mb-6 text-lg">
                Connect with Me
              </h4>
              <p className="text-black/70 dark:text-white/60 text-base mb-6 leading-relaxed">
                Let's connect and create something amazing together.
              </p>
              <div className="flex flex-wrap gap-3">
                {Object.entries(SOCIAL_LINKS).map(([platform, url]) => {
                  const Icon = socialIcons[platform];
                  return Icon ? (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Connect on ${platform}`}
                      className="group relative p-4 bg-primary/5 dark:bg-white/5 rounded-xl border border-primary/25 dark:border-white/10 hover:bg-white/10 hover:border-primary/50 hover:scale-110 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 text-black/70 dark:text-white/60 group-hover:text-primary transition-colors duration-300"></Icon>
                      <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/5 rounded-xl transition-all duration-300 pointer-events-none"></div>
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={300}>
          <div className="pt-8 border-t border-primary/30 dark:border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-black/70 dark:text-white/50 text-base">
                &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All
                rights reserved.
              </p>
              <p className="flex items-center gap-2 text-black/70 dark:text-white/50 text-base">
                Built with{" "}
                <Heart className="w-4 h-4 text-primary fill-primary animate-pulse"></Heart>{" "}
                using React & Tailwind CSS
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};

export default Footer;
