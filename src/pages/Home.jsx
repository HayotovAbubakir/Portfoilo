import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Linkedin, Github, Send, Download } from 'lucide-react';

/**
 * Home Page - Introductory landing page with hero section
 * Displays bio, social links, and call-to-action buttons
 */
const Home = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in space-y-6">
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-2">
                  Hi, I'm <span className="text-sky-500">Abubakir</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                  Frontend Developer & Web Enthusiast
                </p>
              </div>

              <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed max-w-lg">
                I build beautiful, responsive, and user-friendly web applications. 
                Proficient in modern frontend technologies including React, TypeScript, 
                and Tailwind CSS. I'm passionate about creating exceptional digital experiences 
                and writing clean, maintainable code.
              </p>

              {/* Skills Summary */}
              <div className="space-y-3">
                <p className="font-semibold text-gray-900 dark:text-white">
                  Key Technologies:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'React',
                    'TypeScript',
                    'Tailwind CSS',
                    'JavaScript',
                    'Firebase',
                    'Supabase',
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center px-8 py-3 bg-sky-500 text-white rounded-lg font-semibold hover:bg-sky-600 dark:hover:bg-sky-400 dark:text-gray-900 transition-colors group"
                >
                  View My Work
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-sky-500 text-sky-500 dark:text-sky-400 rounded-lg font-semibold hover:bg-sky-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Get In Touch
                </Link>
              </div>
            </div>

            {/* Right - Image/Avatar */}
            <div className="hidden md:flex justify-center items-center animate-slide-in">
              <div className="relative w-80 h-80 bg-gradient-to-br from-sky-400 to-sky-600 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-40 h-40 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-6xl font-bold text-white">A</span>
                  </div>
                  <p className="text-white text-xl font-semibold">Frontend Developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
            About Me
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Professional Summary */}
            <div className="md:col-span-2 space-y-6">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I'm a frontend developer with a passion for building clean, intuitive web applications. 
                With expertise in HTML, CSS, SCSS, Bootstrap, Tailwind, JavaScript, React, and TypeScript, 
                I create responsive and accessible interfaces that work seamlessly across all devices.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I've worked with modern backend technologies including Firebase, Supabase, MySQL, and REST APIs. 
                I'm also experienced with Material-UI (MUI) for rapid prototyping. My approach combines technical 
                expertise with a strong focus on user experience and code quality.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Currently, I'm focused on deepening my expertise in advanced React patterns, TypeScript, 
                and cloud-based solutions to deliver more scalable and robust applications.
              </p>
            </div>

            {/* Contact Info Card */}
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg h-fit">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Get In Touch
              </h3>

              <div className="space-y-4">
                <a
                  href="mailto:hayotovabubakir@gmail.com"
                  className="flex items-start space-x-3 group cursor-pointer"
                >
                  <Mail className="text-sky-500 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white group-hover:text-sky-500 transition-colors">
                      Email
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 break-all">
                      hayotovabubakir@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+998917481820"
                  className="flex items-start space-x-3 group cursor-pointer"
                >
                  <Send className="text-sky-500 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white group-hover:text-sky-500 transition-colors">
                      Phone
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      +998 (91) 748-1820
                    </p>
                  </div>
                </a>

                <a
                  href="https://t.me/abucha_o8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 group cursor-pointer"
                >
                  <Send className="text-sky-500 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white group-hover:text-sky-500 transition-colors">
                      Telegram
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      @abucha_o8
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/abubakir-hayotov-858a84366/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 group cursor-pointer"
                >
                  <Linkedin className="text-sky-500 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white group-hover:text-sky-500 transition-colors">
                      LinkedIn
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      View Profile
                    </p>
                  </div>
                </a>

                <a
                  href="https://github.com/HayotovAbubakir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 group cursor-pointer"
                >
                  <Github className="text-sky-500 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white group-hover:text-sky-500 transition-colors">
                      GitHub
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      View Repositories
                    </p>
                  </div>
                </a>
              </div>

              <a
                href="/Hayotov_Abubakir_CV.pdf"
                download
                onClick={async (e) => {
                  // If the PDF doesn't exist on the server, generate a simple text fallback download
                  try {
                    const res = await fetch('/Hayotov_Abubakir_CV.pdf', { method: 'HEAD' });
                    if (!res.ok) {
                      e.preventDefault();
                      const fallback = `Hayotov Abubakir - CV\n\nEmail: hayotovabubakir@gmail.com\nPhone: +998917481820\nLinkedIn: https://www.linkedin.com/in/abubakir-hayotov-858a84366/\nGitHub: https://github.com/HayotovAbubakir\n\nSummary:\nFrontend developer experienced in React, Tailwind, JavaScript, TypeScript, Firebase, Supabase, and MUI.`;
                      const blob = new Blob([fallback], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'Hayotov_Abubakir_CV.txt';
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                      URL.revokeObjectURL(url);
                    }
                  } catch (err) {
                    // fallback: generate text file
                    e.preventDefault();
                    const fallback = `Hayotov Abubakir - CV\n\nEmail: hayotovabubakir@gmail.com\nPhone: +998917481820\nLinkedIn: https://www.linkedin.com/in/abubakir-hayotov-858a84366/\nGitHub: https://github.com/HayotovAbubakir\n\nSummary:\nFrontend developer experienced in React, Tailwind, JavaScript, TypeScript, Firebase, Supabase, and MUI.`;
                    const blob = new Blob([fallback], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'Hayotov_Abubakir_CV.txt';
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    URL.revokeObjectURL(url);
                  }
                }}
                className="w-full mt-6 inline-flex px-4 py-2 bg-sky-500 text-white rounded-lg font-semibold hover:bg-sky-600 transition-colors items-center justify-center gap-2"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
