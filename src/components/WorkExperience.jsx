import React from "react";

const WorkExperience = () => {
  const experiences = [
    {
      title: "NVIDIA",
      projectLabel: "Account",
      company: "HCLTech",
      role: "Data Annotator, Quality Specialist, AI Developer",
      duration: "March 11, 2026 - Present",
      description:
        "Robotics data collection, autonomous vehicle training support, and quality management for the NVIDIA account.",
      technologies: [
        "Python",
        "Node.js",
        "Ubuntu/Linux",
        "Google Sheets",
        "Google Apps Script",
      ],
      achievementHeading: "Quality & AI Data",
      highlight: {
        title: "Gear Manager · 60+ Ubuntu laptops",
        description:
          "Built a Python tool to remotely inspect robotics collection files for duplicates and potential fraud across more than 60 office Ubuntu laptops.",
      },
      achievements: [
        "Manage individual quality scores and guide team members on task requirements",
        "Recorded Long Horizon and UMI robotics data using motion trackers and grippers for later robot training",
        "Support Alpamayo training involving traffic laws, road etiquette, and driving behavior",
        "Compare AM/PM tasks and versions, reconcile counts, and preserve feedback notes",
      ],
      details: [
        {
          title: "AM/PM audit workflow",
          description:
            "Map task numbers between shifts, remove duplicate counts, exclude entries marked Exceeded, and update feedback without losing existing notes. Use spreadsheet highlighting to make results easier to review.",
        },
        {
          title: "QualiTrack–UMI — planning & requirements",
          description:
            "Planned centralized audit submissions and dashboards with design targets of approximately 10 concurrent Quality Specialists and thousands of records. Considered browser access through a local server and explored Python, CSV, JSON, and SQLite options.",
        },
        {
          title: "iPhone custody system — requirements & design",
          description:
            "Defined a QR-based system for paired office iPhones, with Admin, Team Lead, and Agent access; assignment, return, swap, and device-status records; and mobile and desktop dashboard requirements.",
        },
      ],
    },
    {
      title: "Integrated Brokerage System",
      company: "Asian Business Solutions Inc.",
      role: "Quality Assurance / Frontend Developer - Freelance (Project Based)",
      duration: "January 2025 - August 2025",
      description:
        "Designed and developed responsive, user-friendly web pages for an Integrated Brokerage System supporting insurance brokerage operations.",
      technologies: ["Quality Assurance", "Frontend Development", "UI/UX"],
      achievements: [
        "Developed responsive web pages to support efficient insurance brokerage operations",
        "Collaborated with cross-functional teams to improve UI/UX, navigation, and client engagement",
      ],
    },
    {
      title: "AMA-Computer College's Website",
      company: "AMA Computer College",
      role: "Lead Developer",
      duration: "Started 2023 - Completed",
      description:
        "Led the development of the school's official website using modern web technologies and best practices.",
      technologies: ["React", "JavaScript", "TailwindCSS", "HTML"],
      achievements: [
        "Created a user-friendly front page for school inquiries",
        "Developed an accessible interface for prospective students",
        "Streamlined the school inquiry process",
      ],
    },
    {
      title: "Applicant Tracking System",
      company: "GlobalTek Inc.",
      role: "Software Engineer - Internship, Lead",
      duration: "September 2024 - January 2025",
      description:
        "Serves as a helping tool for the HR, hiring manager, and recruiter.",
      technologies: [
        "Next.js",
        "React",
        "Node.js",
        "TypeScript",
        "TailwindCSS",
        "MongoDB",
      ],
      achievements: [
        "Developed HR management interface",
        "Implemented applicant tracking functionality",
        "Created a user-friendly hiring process workflow",
        "Contributed to website and full stack development and led interns on the project",
      ],
    },

    {
      title: "Brand Asia Awards Website",
      company: "Brand Asia Awards",
      role: "Web Developer",
      duration: "April 2022 - February 2024",
      description:
        "A static website providing information about Brand Asia Awards.",
      technologies: ["Static Websites", "Frontend Development"],
      achievements: [
        "Developed a static frontend website for people seeking information about the awards company",
      ],
    },
    {
      title: "Little Law, P.A. Website",
      company: "Pineapple Staffing",
      role: "Web Developer",
      duration: "October 2021 - April 2022",
      description:
        "Developed the Little Law, P.A. website through Pineapple Staffing, helping visitors find information and book appointments with a lawyer.",
      technologies: ["React", "Node.js", "JavaScript", "CSS"],
      achievements: [
        "Developed the law agency's website for visitors seeking legal information",
        "Supported appointment booking with a lawyer",
      ],
    },
  ];

  return (
    <div className="relative">
      {/* Gradient background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-blue-400 rounded-full blur-3xl opacity-30"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-3xl sm:text-3xl md:text-4xl font-preahvihear mb-8 sm:mb-10 md:mb-12 gradient-text text-center md:text-left">
          Work Experience
        </h2>

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group hover-lift animated-border p-[1px] rounded-2xl"
            >
              <div className="p-4 sm:p-5 md:p-6 rounded-2xl glass-effect">
                <div className="flex flex-col md:flex-row justify-between mb-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2 text-center md:text-left">
                      {exp.company}
                    </h3>
                    <p className="text-blue-400 font-medium text-center md:text-left">
                      {exp.role}
                    </p>
                  </div>
                  <span className="text-gray-400 mt-2 md:mt-0 md:ml-4 md:shrink-0 text-center md:text-right">
                    {exp.duration}
                  </span>
                </div>

                <p className="text-gray-400 text-sm mb-4 text-center md:text-left">
                  {exp.projectLabel || "Project"}: {exp.title}
                </p>

                <p className="text-gray-300 mb-4 text-center md:text-left text-sm sm:text-base">
                  {exp.description}
                </p>

                {exp.highlight && (
                  <div className="experience-highlight mb-5 border-l-2 border-blue-400 bg-blue-900/20 p-4 text-left">
                    <h4 className="text-lg font-semibold text-blue-300 mb-2">
                      {exp.highlight.title}
                    </h4>
                    <p className="text-sm sm:text-base text-gray-300">
                      {exp.highlight.description}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                  {exp.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm rounded-full bg-blue-900/40 text-blue-300 smooth-hover hover:bg-blue-800/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.achievementHeading && (
                  <h4 className="text-xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    {exp.achievementHeading}
                  </h4>
                )}
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm sm:text-base text-center md:text-left">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="hover:text-blue-400 smooth-hover">
                      {achievement}
                    </li>
                  ))}
                </ul>
                {exp.details && (
                  <details className="experience-details mt-5 border-t border-gray-700 pt-4">
                    <summary className="cursor-pointer text-blue-400 text-sm sm:text-base font-medium">
                      Workflow details & planned systems
                    </summary>
                    <div className="mt-4 space-y-4 text-left">
                      {exp.details.map((detail) => (
                        <div key={detail.title}>
                          <h4 className="text-white font-medium mb-2 text-sm sm:text-base">
                            {detail.title}
                          </h4>
                          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                            {detail.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkExperience;
