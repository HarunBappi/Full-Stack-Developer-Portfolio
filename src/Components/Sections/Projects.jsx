import React, { useRef, useState } from "react";
import { categories, projects } from "../../Data/projects";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Globe,
  Palette,
  Target,
  Zap,
} from "lucide-react";
import FadeIn from "../Animations/FadeIn";
import ProjectCard from "../Ui/ProjectCard";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  // Reset carousel when category changes
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollToIndex = (index) => {
    setCurrentIndex(index);
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.offsetWidth / 3;
      container.scrollTo({
        left: cardWidth * index,
        behavior: "smooth",
      });
    }
  };

  const nextSlide = () => {
    const maxIndex = Math.max(0, filteredProjects.length - 3);
    const newIndex = Math.min(currentIndex + 1, maxIndex);
    scrollToIndex(newIndex);
  };

  const prevSlide = () => {
    const newIndex = Math.max(currentIndex - 1, 0);
    scrollToIndex(newIndex);
  };

  //   Category icons Maping
  const categoryIcons = {
    All: Target,
    "Web Apps": Globe,
    "UI Components": Palette,
    "Full Stack": Zap,
  };
  return (
    <section id="projects" className="relative py-5 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-primary/10 opacity-20 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <Briefcase className="w-4 h-4 text-black dark:text-primary"></Briefcase>
              <span className="text-base font-medium text-black dark:text-primary">My Work</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-normal text-black dark:text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-black/70 dark:text-white max-w-2xl mx-auto">
              Showcasing my best Work and Achievements.
            </p>
          </div>
        </FadeIn>
        {/* Category Filtered */}
        <FadeIn delay={100}>
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`group relative px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === category ? "bg-primary/10 border-primary/40 text-black dark:text-white" : "bg-white/5 border-white/10 text-black/70 dark:text-white/70  hover:text-black dark:hover:text-white hover:bg-primary/10 dark:hover:bg-white/10"}`}
              >
                <div className="relative flex items-center gap-2">
                  {React.createElement(categoryIcons[category], {
                    className: "w-4 h-4",
                  })}
                  <span className="text-base font-medium">{category}</span>
                </div>
                {activeCategory === category && (
                  <div className="absolute inset-0 bg-primary blur-lg opacity-65"></div>
                )}
              </button>
            ))}
          </div>
        </FadeIn>
        {/* Projects Carousel */}
        <FadeIn delay={200}>
          <div className="relative">
            <div
              className="overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar"
              ref={scrollContainerRef}
            >
              <div className="flex gap-6 pb-4">
                {filteredProjects.map((project) => (
                  <div
                    className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start"
                    key={project.id}
                  >
                    <ProjectCard project={project}></ProjectCard>
                  </div>
                ))}
              </div>
            </div>
            {/* navigations Arrows */}
            {filteredProjects.length > 3 && (
              <>
                <button
                  className="flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-primary/20 dark:bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-primary/30 dark:hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed z-10"
                  onClick={prevSlide}
                  disabled={currentIndex === 0}
                  aria-label="Previous Projects"
                >
                  <ChevronLeft className="w-6 h-6 text-black dark:text-white"></ChevronLeft>
                </button>
                <button
                  onClick={nextSlide}
                  disabled={currentIndex >= filteredProjects.length - 3}
                  className="flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-primary/20 dark:bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-primary/30 dark:hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed z-10"
                  aria-label="Next Projects"
                >
                  <ChevronRight className="w-6 h-6 text-black dark:text-white"></ChevronRight>
                </button>
              </>
            )}
            {/* navigations Dots */}
            {filteredProjects.length > 3 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                {Array.from({
                  length: Math.max(0, filteredProjects.length - 2),
                }).map((_, index) => (
                  <button
                    key={index}
                    className={`transition-all duration-300 rounded-full ${index === currentIndex ? "bg-black dark:bg-primary w-6 h-2" : "bg-primary/40 dark:bg-white/30 w-2 h-2 hover:bg-white/50"}`}
                    onClick={() => scrollToIndex(index)}
                    aria-label={`Go to Slide ${index + 1}`}
                  ></button>
                ))}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Projects;
