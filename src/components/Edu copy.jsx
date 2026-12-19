
import React from "react";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaCheckCircle,
} from "react-icons/fa";
import companyLogo from "../assets/images/Ova.webp";

const experience = {
  company: "Ova Space Technology Company",
  position: "Frontend Developer",
  type: "Internship",
  date: "June 2025 - September 2025",
  description:
    "Worked as a frontend developer intern, contributing to web application development and collaborating with the development team.",
  responsibilities: [
    "Developed and maintained responsive user interfaces.",
    "Worked with reusable components and frontend functionality.",
    "Collaborated with team members using Git and GitHub.",
  ],
  technologies: [
    "Angular",
    "HTML",
    "CSS",
    "JavaScript",
    "MySQL",
    "Git",
    "GitHub",
  ],
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="text-white py-14 px-4 sm:px-6 lg:px-20 max-w-5xl mx-auto"
    >
      <h3 className="text-3xl sm:text-4xl text-center font-bold mb-2">
        My <span className="text-cyan-500">Experience</span>
      </h3>

      <p className="text-base sm:text-lg text-center mb-12 text-gray-400">
        My professional journey and industry experience.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative bg-slate-900/70 border border-slate-700/60
        rounded-2xl p-6 sm:p-8 shadow-xl
        hover:border-cyan-500/50 transition-colors duration-300"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center
        sm:justify-between gap-4 mb-6">

          <div className="flex items-center gap-4">
            <a
              href="https://ovaspace.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <img
                src={companyLogo}
                alt="Ova Space Technology Company logo"
                className="w-14 h-14 object-contain rounded-xl bg-white p-2"
              />

              <div>
                <h4 className="text-xl sm:text-2xl font-bold
                 group-hover:text-cyan-400 transition-colors">
                  Frontend Developer
                </h4>

                <p className="text-cyan-400 mt-1 flex items-center gap-2">
                  Ova Space Technology Company

                </p>
              </div>
            </a>

            {/* <div>
              <h4 className="text-xl sm:text-2xl font-bold">
                {experience.position}
              </h4>
              <p className="text-cyan-400 mt-1">
                {experience.company}
              </p>
            </div> */}
          </div>

          <div className="sm:text-right">
            <span className="inline-block text-xs text-cyan-400
            bg-cyan-500/10 px-3 py-1 rounded-full mb-2">
              {experience.type}
            </span>
            <p className="text-sm text-gray-400">
              {experience.date}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-300 leading-relaxed mb-7">
          {experience.description}
        </p>

        {/* Responsibilities */}
        <div className="mb-7">
          <h5 className="text-lg font-semibold mb-4">
            Key Responsibilities
          </h5>

          <ul className="space-y-3">
            {experience.responsibilities.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <FaCheckCircle className="text-cyan-500 mt-1 shrink-0" />
                <span className="text-gray-300 text-sm sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div>
          <h5 className="text-lg font-semibold mb-4">
            Technologies Used
          </h5>

          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1.5 text-sm rounded-lg
                bg-slate-800 text-cyan-300 border border-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
