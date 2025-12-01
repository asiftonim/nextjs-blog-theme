import { useEffect, useRef, useState } from 'react';

export default function AboutSection({ about, name }) {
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

  const stats = [
    { value: about.experience, label: 'Experience' },
    { value: about.projectsCompleted, label: 'Projects' },
    { value: about.clients, label: 'Happy Clients' },
  ];

  return (
    <section
      id="about"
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
            <span className="text-white">About </span>
            <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gradient-3 to-gradient-1 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image / Illustration */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gradient-3/20 to-gradient-1/20 rounded-2xl blur-2xl" />

              {/* Image container */}
              <div className="relative glass rounded-2xl p-8 hover-scale">
                {/* Abstract Developer Illustration */}
                <div className="aspect-square relative">
                  <svg
                    viewBox="0 0 400 400"
                    className="w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Background Circle */}
                    <circle
                      cx="200"
                      cy="200"
                      r="180"
                      fill="url(#about-gradient)"
                      opacity="0.1"
                    />

                    {/* Code Editor Window */}
                    <rect x="60" y="80" width="280" height="200" rx="10" fill="#1a1a2e" stroke="#00D4FF" strokeWidth="2" />
                    <circle cx="85" cy="100" r="6" fill="#FF6B6B" />
                    <circle cx="105" cy="100" r="6" fill="#FFE66D" />
                    <circle cx="125" cy="100" r="6" fill="#4ECDC4" />

                    {/* Code Lines */}
                    <rect x="80" y="130" width="120" height="8" rx="4" fill="#7D7AFF" opacity="0.8" />
                    <rect x="80" y="150" width="180" height="8" rx="4" fill="#00D4FF" opacity="0.6" />
                    <rect x="100" y="170" width="140" height="8" rx="4" fill="#FF76B8" opacity="0.7" />
                    <rect x="100" y="190" width="100" height="8" rx="4" fill="#4ECDC4" opacity="0.6" />
                    <rect x="80" y="210" width="160" height="8" rx="4" fill="#7D7AFF" opacity="0.5" />
                    <rect x="80" y="230" width="80" height="8" rx="4" fill="#00D4FF" opacity="0.7" />
                    <rect x="80" y="250" width="200" height="8" rx="4" fill="#FFE66D" opacity="0.5" />

                    {/* Flutter Bird */}
                    <g transform="translate(270, 290) scale(0.4)">
                      <polygon fill="#00D4FF" points="80,0 0,80 25,105 130,0" />
                      <polygon fill="#7D7AFF" points="79,73 37,115 62,140 87,115 130,72" />
                      <polygon fill="#2121E2" points="62,140 80,158 130,158 87,115" />
                    </g>

                    {/* Floating Elements */}
                    <circle cx="330" cy="120" r="15" fill="#00D4FF" opacity="0.3">
                      <animate attributeName="cy" values="120;100;120" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="50" cy="250" r="10" fill="#FF76B8" opacity="0.4">
                      <animate attributeName="cy" values="250;270;250" dur="2.5s" repeatCount="indefinite" />
                    </circle>

                    <defs>
                      <linearGradient id="about-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00D4FF" />
                        <stop offset="100%" stopColor="#7D7AFF" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <h3 className="text-2xl font-semibold text-white mb-4">
              Passionate Flutter Developer
            </h3>

            <div className="text-gray-400 space-y-4 mb-8 leading-relaxed">
              {about.bio.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`glass rounded-xl p-4 text-center transition-all duration-500 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Download Resume Button */}
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gradient-3 to-gradient-1 rounded-full text-gray-900 font-semibold hover:opacity-90 transition-all hover:scale-105"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
