import React from "react";
import FadeIn from "../Animations/FadeIn";
import { Code2, Wrench } from "lucide-react";
import services from "../../Data/services";

const Services = () => {
  return (
    <section id="services" className="relative py-5 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 opacity-20 rounded-full blur-3xl"></div>
      </div>
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px ),
            (to bottom, white 1px, transparent 1px ),
                `,
                backgroundSize: '30px 30px'
        }}
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
                    <Wrench className="w-4 h-4 text-black dark:text-primary"></Wrench>
                    <span className="text-base font-medium text-black dark:text-primary tracking-wider uppercase">What I Offer</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-normal text-black dark:text-white mb-4 max-w-2xl mx-auto">Built for Innovation. Designed for results.</h2>
                <p className="text-lg text-black/70 dark:text-white/60 max-w-xl mx-auto">Comprehensive solutions to transform your ideas into exceptional digital experiences.</p>
            </div>
        </FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 ">
            {services.slice(0,2).map((service, index)=>{
                const IconComponent = service.icon || Code2;
                return(
                    <FadeIn key={service.id} delay={100 + index *100}>
                        <div className="group relative bg-primary/5 dark:bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-primary/30 transition-all duration-300 h-full min-h-70 flex flex-col">
                            <div className="mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <IconComponent className="w-8 h-8 text-black dark:text-primary"></IconComponent>
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl font-semibold text-black/70 dark:text-white mb-3 group-hover:text-black dark:group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                                <p className="text-black/70 dark:text-white/60 leading-relaxed">{service.description}</p>
                            </div>
                            <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-3xl transition-all duration-300 pointer-events-none"></div>
                        </div>
                    </FadeIn>
                )
            })}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(2).map((service, index)=>{
                const IconComponent = service.icon || Code2;
                return(
                    <FadeIn key={service.id} delay={300 + index *100}>
                        <div className="group relative bg-primary/5 dark:bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full">
                            <div className="mb-4">
                                <div className="w-12 h-12 rounded-xl bg-white dark:bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <IconComponent className="w-6 h-6 text-black dark:text-primary"></IconComponent>
                                </div>
                            </div>
                            <div className="">
                                <h3 className="text-lg font-semibold text-black/70 dark:text-white mb-2 group-hover:text-black dark:group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                                <p className="text-base text-black/60 dark:text-white/60 leading-relaxed line-clamp-3">{service.description}</p>
                            </div>
                            <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none"></div>
                        </div>
                    </FadeIn>
                )
            })}
        </div>
      </div>
    </section>
  );
};

export default Services;
