import React from "react";
import {
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiTailwindcss,
} from "react-icons/si";
import RadialGradientBackground from "../Backgrounds/RadialGradientBackground";
import FadeIn from "../Animations/FadeIn";
import { Code2, Download, Sparkles } from "lucide-react";
import { ABOUT_STATS, PERSONAL_INFO } from "../../utilities/constants";
import Skills from "./Skills";
import { skill } from "../../Data/skill";

const About = () => {
  return (
    <section id="about" className="relative py-5 overflow-hidden">
      <RadialGradientBackground variant="about">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Left Column Content */}
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-8">
                <FadeIn delay={60}>
                  <div className="inline-flex gap-2.5 items-center px-5 py-2.5 border border-primary/30 bg-primary/10 rounded-full w-fit">
                    <Code2 className="w-4 h-4 text-black dark:text-primary"></Code2>
                    <span className="text-base text-black dark:text-primary font-medium">
                      Full-Stack Developer
                    </span>
                    <Sparkles className="w-4 h-4 text-black dark:text-primary"></Sparkles>
                  </div>
                </FadeIn>
                <FadeIn delay={100}>
                  <h2 className="text-4xl lg:text-5xl font-normal text-black dark:text-white leading-tight">
                    Crafting Digital Experiences that Matter
                  </h2>
                </FadeIn>
                <FadeIn delay={200}>
                  <div className="flex flex-col gap-4">
                    {PERSONAL_INFO.bio.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-xl text-black/70 dark:text-white/70 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </FadeIn>
              </div>
              <FadeIn delay={300}>
                <div className="grid grid-cols-2 lg:grid-cols-3  gap-8 pl-3">
                  {ABOUT_STATS.map((stat, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-4 top-0 w-1 h-full bg-linear-to-b from-primary via-primary/50 to-primary/20 rounded-full"></div>
                      <div className="text-3xl font-normal text-black dark:text-white mb-2 font-mono ">
                        {stat.value}
                      </div>
                      <p className="text-base text-black/70 dark:text-white/60 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <FadeIn delay={400}>
                <button
                  onClick={() => window.open(PERSONAL_INFO.resume, "_blank")}
                  className="inline-flex items-center gap-3 bg-primary dark:bg-white hover:bg-primary/80 dark:hover:bg-white/90 text-black rounded-full px-8 py-4 text-xl font-medium transition-all duration-300 w-fit group"
                >
                  <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300"></Download>
                  Download Resume
                </button>
              </FadeIn>
            </div>
            {/* Right column Content */}
            <FadeIn delay={200}>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 relative group">
                  <div className="absolute inset-0 bg-linear-to-br from-primary/50 to-primary/25
                   dark:bg-linear-to-br dark:from-primary/10 dark:to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                  <div className="relative bg-white/5 border border-primary/25 dark:border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-black/10 dark:bg-primary/10 rounded-xl">
                        <Code2 className="w-6 h-6 text-black dark:text-primary"></Code2>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                          Expertise
                        </h3>
                        <p className="text-base text-black/70 dark:text-white/70 leading-relaxed">
                          Specialized in building scalable web applications with
                          modern technologies and practices
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute inset-0 bg-linear-to-br from-primary/50 to-primary/25
                   dark:bg-linear-to-br dark:from-primary/10 dark:to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                  <div className="relative bg-white/5 border border-primary/25 dark:border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full">
                    <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
                      <Sparkles className="w-5 h-5 text-black dark:text-primary"></Sparkles>
                    </div>
                    <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                      Clean Code
                    </h3>
                    <p className="text-base text-black/70 dark:text-white/70 leading-relaxed">
                      Writing Maintainable, well-documented code that scales.
                    </p>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute inset-0 bg-linear-to-br from-primary/50 to-primary/25
                   dark:bg-linear-to-br dark:from-primary/10 dark:to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                  <div className="relative bg-white/5 border border-primary/25 dark:border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full">
                    <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
                      <Download className="w-5 h-5 text-black dark:text-primary"></Download>
                    </div>
                    <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                      Performance
                    </h3>
                    <p className="text-base text-black/70 dark:text-white/70 leading-relaxed">
                      Optimizing for speed and eficient in every project.
                    </p>
                  </div>
                </div>
                <div className="col-span-2 relative group">
                  <div className="absolute inset-0 bg-linear-to-br from-primary/50 to-primary/25
                   dark:bg-linear-to-br dark:from-primary/10 dark:to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                  <div className="relative bg-white/5 border border-primary/25 dark:border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                    <div className="grid grid-cols-3 gap-6 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black dark:text-primary mb-1">
                          100%
                        </div>
                        <div className="text-xs text-black/70 dark:text-white/70">
                          Client Satisfaction
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black dark:text-primary mb-1">
                          24/7
                        </div>
                        <div className="text-xs text-black/70 dark:text-white/70">
                          Support Available
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black dark:text-primary mb-1">
                          Fast
                        </div>
                        <div className="text-xs text-black/70 dark:text-white/70">
                          Delivery Time
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Skills Grid Sections */}
          <FadeIn delay={500}>
            <div className="flex flex-col items-center gap-8 h-61.25">
              <div className="text-center">
                <h3 className="text-2xl font-normal text-black dark:text-white mb-2">
                  Tech Stack & Expertise
                </h3>
                <p className="text-base text-black/70 dark:text-white/70">
                  Technologies I work with to build amazing products.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4 w-full max-w-4xl">
                {skill.map((skill, index) => (
                  <div
                    className="group relative dark:bg-white/5 dark:hover:bg-white/10 border border-primary/50 dark:border-white/10 hover:border-primary/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-105"
                    key={index}
                  >
                    <skill.icon className="text-3xl text-black dark:text-primary" />
                    <div className="text-base text-black/70 dark:text-white/80 font-medium text-center">{skill.name}</div>
                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/10 rounded-2xl transition-all duration-300"></div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </RadialGradientBackground>
    </section>
  );
};

export default About;
