import { useEffect, useRef, useState } from 'react';

export default function SkillsSection({ skills }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 px-4 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">My </span>
            <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gradient-3 to-gradient-1 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Primary Skills with Progress Bars */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <svg
                className="w-6 h-6 text-gradient-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Core Technologies
            </h3>
            <div className="space-y-6">
              {skills.primary.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  index={index}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </div>

          {/* State Management */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <svg
                className="w-6 h-6 text-gradient-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"
                />
              </svg>
              State Management
            </h3>
            <div className="space-y-6">
              {skills.stateManagement.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  index={index}
                  isVisible={isVisible}
                  variant="secondary"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Additional Skills */}
        <div
          className={`mt-16 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-xl font-semibold text-white mb-6 text-center">
            Additional Skills & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.additional.map((skill, index) => (
              <span
                key={skill}
                className={`px-4 py-2 glass rounded-full text-gray-300 hover:text-white hover:border-gradient-3 transition-all duration-300 cursor-default ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${500 + index * 50}ms` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Flutter Decorative Element */}
        <div
          className={`mt-16 flex justify-center transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-gradient-3 to-gradient-1 blur-2xl opacity-20" />
            <div className="relative glass rounded-2xl p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 animate-float">
                <svg
                  viewBox="0 0 256 317"
                  className="w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="skills-flutter-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D4FF" />
                      <stop offset="50%" stopColor="#7D7AFF" />
                      <stop offset="100%" stopColor="#2121E2" />
                    </linearGradient>
                  </defs>
                  <g>
                    <polygon
                      fill="url(#skills-flutter-gradient)"
                      points="157.67,0 0,157.67 48.8,206.47 255.27,0"
                    />
                    <polygon
                      fill="url(#skills-flutter-gradient)"
                      points="156.57,145.4 72.27,229.7 121.07,278.5 169.87,229.7 255.27,144.3"
                    />
                    <polygon
                      fill="#00D4FF"
                      fillOpacity="0.7"
                      points="121.07,278.5 158.97,316.4 255.27,316.4 169.87,229.7"
                    />
                  </g>
                </svg>
              </div>
              <p className="text-gray-400 text-sm">
                Continuously learning and exploring new Flutter features
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ skill, index, isVisible, variant = 'primary' }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setWidth(skill.level);
      }, 300 + index * 100);
      return () => clearTimeout(timer);
    }
  }, [isVisible, skill.level, index]);

  const gradientClass =
    variant === 'primary'
      ? 'from-gradient-3 to-gradient-1'
      : 'from-gradient-1 to-gradient-2';

  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-gray-300 font-medium">{skill.name}</span>
        <span className="text-gray-500">{skill.level}%</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${gradientClass} rounded-full transition-all duration-1000 ease-out skill-bar`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
