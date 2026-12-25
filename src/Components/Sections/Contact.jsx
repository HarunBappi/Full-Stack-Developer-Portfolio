import React, { useRef, useState } from "react";
import { BsGithub, BsTwitter } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";
import FadeIn from "../Animations/FadeIn";
import {  Mail, MapPin, MessagesSquare, Send } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "../../utilities/constants";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    from_name: "",
    user_email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.from_name || !formData.user_email || !formData.message) {
    setStatus({
      type: "error",
      message: "Please fill in all fields",
    });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(formData.user_email)) {
    setStatus({
      type: "error",
      message: "Please enter a valid email",
    });
    return;
  }

  emailjs
    .sendForm(
      "service_b8rgtwl",
      "template_s7w981f",
      form.current,
      "1x1CBS1LG-6Qr53Yt"
    )
    .then(
      () => {
        setStatus({
          type: "success",
          message: "Message sent successfully!",
        });

        setFormData({
          from_name: "",
          user_email: "",
          message: "",
        });

        setTimeout(() => {
          setStatus({
            type: "",
            message: "",
          });
        }, 5000);
      },
      (error) => {
        console.log(error);

        setStatus({
          type: "error",
          message: "Failed to send message. Please try again.",
        });
      }
    );
};

  const socialIcons = {
    github: BsGithub,
    linkedin: LiaLinkedin,
    twitter: BsTwitter,
    facebook: FaFacebook,
  };
  return (
    <section id="contact" className="relative overflow-hidden py-5">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 opacity-30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 opacity-30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 ">
        <FadeIn delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <MessagesSquare className="w-4 h-4 text-black dark:text-primary"></MessagesSquare>
              <span className="text-base text-black dark:text-primary font-medium tracking-wider uppercase">
                Get In Touch
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl text-black dark:text-white font-normal mb-4">
              Let's Work Together
            </h2>
            <p className="text-lg text-black/70 dark:text-white/60 max-w-2xl mx-auto">
              Have a project in mind? Let's discuss how we can bring your ideas
              to life.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn delay={100}>
            <div className="bg-primary/5 dark:bg-white/5 border border-primary/20 dark:border-white/10 rounded-2xl p-8">
              <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-base font-medium text-black dark:text-white/80 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="from_name"
                    value={formData.from_name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-white/10 rounded-xl text-black dark:text-white placeholder-black/40 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-base font-medium text-black dark:text-white/80 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="user_email"
                    value={formData.user_email}
                    onChange={handleChange}
                    placeholder="Your email@example.com"
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-white/10 rounded-xl text-black dark:text-white placeholder-black/40 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-base font-medium text-black dark:text-white/80 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about your projects..."
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-white/10 rounded-xl text-black dark:text-white placeholder-black/40 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-linear-to-r from-primary/10 to-primary text-white font-medium rounded-xl hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span className="text-black/70 dark:text-white/80 hover:text-black dark:hover:text-white">Send Message</span>
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 text-black dark:text-white"></Send>
                </button>

                {status.message && (
                  <div
                    className={`p-4 rounded-xl ${status.type === "success" ? "bg-green-500/10 border border-green-500/20 text-green-400" : "bg-red-500/10 border border-red-500/20 text-red-400"}`}
                  >
                    {status.message}
                  </div>
                )}
              </form>
            </div>
          </FadeIn>
          {/* Contact Info */}
          <FadeIn delay={200}>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-black dark:text-white mb-4">
                  Let's Connect
                </h3>
                <p className="text-black/70 dark:text-white/60 leading-relaxed">
                  I'm always open to discussing new projects, creative ideas, or
                  opportunities to be part of your vision. Feel free to reach
                  out!
                </p>
              </div>
              <div className="space-y-4">
                <div className="group relative bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white dark:bg-primary/20 border border-primary/30 rounded-xl">
                      <Mail className="w-6 h-6 text-black dark:text-primary"></Mail>
                    </div>
                    <div className="flex-1">
                      <p className="text-base text-black/70 dark:text-white/60 mb-1">Email</p>
                      <a
                        href={`mailto: ${PERSONAL_INFO.email}`}
                        className="text-black/70  dark:text-white hover:text-black dark:hover:text-primary transition-colors font-medium"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none"></div>
                </div>
                <div className="group relative bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white dark:bg-primary/20 border border-primary/30 rounded-xl">
                      <MapPin className="w-6 h-6 text-black dark:text-primary"></MapPin>
                    </div>
                    <div className="flex-1">
                      <p className="text-base text-black/70 dark:text-white/60 mb-1">Location</p>
                      <p className="text-black/70 dark:text-white font-medium">
                        {PERSONAL_INFO.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-5">
              <p className="text-base text-black/70 dark:text-white/60 mb-4">Connetc with Me</p>
              <div className="flex gap-4">
                {Object.entries(SOCIAL_LINKS).map(([platform, url]) => {
                  const Icon = socialIcons[platform];
                  return Icon ? (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-primary/5 dark:bg-white/5 rounded-xl border border-white/10 hover:bg-primary/10 dark:hover:bg-white/10 hover:border-primary/50 hover:scale-110 transition-all duration-300 group"
                    >
                      <Icon className="w-6 h-6 text-black/70 dark:text-white/60 group-hover:text-black dark:group-hover:text-primary transition-colors"></Icon>
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Contact;
