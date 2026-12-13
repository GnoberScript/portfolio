import { TypeAnimation } from "react-type-animation";
import profile from "../assets/profile.png";
import { FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";

const Hero = () => {
  return (
    <div className="pt-24 flex flex-col items-center gap-8 md:flex-row md:gap-12">
      {/* Image container with modern styling */}
      <div className="flex-shrink-0">
        <div className="relative w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] md:w-[280px] md:h-[280px]">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-900 blur-sm rounded-2xl rotate-6 transform transition-transform hover:rotate-12 duration-300"></div>
          <img
            src={profile}
            alt="Benjamin Joshua N. Rebong"
            className="absolute inset-0 w-full h-full object-cover rounded-2xl z-10 "
          />
        </div>
      </div>

      <div className="flex-1">
        <div className="mb-12">
          <h4 className="text-[20px] sm:text-[22px] md:text-[24px] font-preahvihear text-blue-400 text-center md:text-left">
            Hello! I am
          </h4>
          <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-preahvihear text-center md:text-left">
            Benjamin Joshua N. Rebong
          </h2>
          <div className="text-center md:text-left text-[28px] sm:text-[32px] md:text-[36px] font-preahvihear">
            <TypeAnimation
              sequence={[
                "a Quality Specialist",
                1000,
                "an AI Developer",
                1000,
                "a Data Annotator",
                1000,
                "a Software Engineer",
                1000,
                "a UI/UX Designer",
                1000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
            />
          </div>
        </div>

        <div className="text-[14px] space-y-4 max-w-lg text-center md:text-justify">
          <p>
            I work at HCLTech on the NVIDIA account as a Data Annotator, Quality
            Specialist, and AI Developer. I support robotics data collection and
            autonomous vehicle training, manage individual quality scores, and
            guide team members on task requirements.
          </p>
          <p>
            I developed <strong>Gear Manager in Python</strong> to remotely
            inspect collection files across{" "}
            <strong>more than 60 office Ubuntu laptops</strong> for duplicate
            and potentially fraudulent files. My background also includes full
            stack web development.
          </p>
          <p>
            During my time in college, I had the opportunity to lead my batch in
            many projects. I was also entrusted with creating my school's
            website, a project that I'm proud of, and that reflects my
            commitment in using technology to make a positive impact.
          </p>
        </div>
        <div className="hero-links mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4">
          <a
            className="resume-button inline-flex items-center justify-center gap-2 rounded-md bg-blue-900/40 px-4 py-3 text-sm font-semibold"
            href="/Benjamin-Rebong-Resume-V2.pdf"
            download
          >
            <FiDownload aria-hidden="true" /> Download resume
          </a>
          <a
            className="hero-social inline-flex items-center gap-2 text-sm text-gray-300 py-3"
            href="https://www.linkedin.com/in/benjamin-rebong-15a5b12a2/"
            target="_blank"
            rel="noreferrer"
          >
            <FiLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a
            className="hero-social inline-flex items-center gap-2 text-sm text-gray-300 py-3"
            href="https://github.com/GnoberScript"
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
