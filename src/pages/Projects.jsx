import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

/**
 * Projects Page - Showcase of completed projects
 * Features interactive project cards with links to live demos and github repos
 */
const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description:
        'Full-stack e-commerce platform with product catalog, shopping cart, and secure checkout. Integrated with Firebase for authentication and real-time database.',
      image: '🛍️',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Stripe'],
      github: 'https://github.com/HayotovAbubakir',
      live: 'https://big-project-eosin.vercel.app/',
      featured: true,
    },
    {
      id: 2,
      title: 'Task Management App',
      description:
        'Collaborative task management application with real-time updates, user authentication, and role-based access control. Built with React and Supabase.',
      image: '✅',
      technologies: ['React', 'Supabase', 'Tailwind CSS', 'PostgreSQL'],
      github: 'https://github.com/HayotovAbubakir',
      live: '#',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description:
        'Real-time weather application fetching data from OpenWeather API. Features city search, current weather, and 7-day forecast with beautiful visualizations.',
      image: '🌤️',
      technologies: ['React', 'API', 'Tailwind CSS', 'JavaScript'],
      github: 'https://github.com/HayotovAbubakir',
      live: '#',
    },
    {
      id: 4,
      title: 'Social Media Feed',
      description:
        'Dynamic social media feed with post creation, likes, comments, and user profiles. Features infinite scrolling and real-time notifications using WebSockets.',
      image: '📱',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      github: 'https://github.com/HayotovAbubakir',
      live: '#',
    },
    {
      id: 5,
      title: 'Personal Blog',
      description:
        'Feature-rich blogging platform with markdown support, categories, tags, and search functionality. Implemented dark mode and performance optimization.',
      image: '📝',
      technologies: ['React', 'Markdown', 'Tailwind CSS', 'SEO'],
      github: 'https://github.com/HayotovAbubakir',
      live: '#',
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description:
        'Responsive portfolio website showcasing projects and skills. Features smooth animations, theme toggle, and SEO optimization for better search visibility.',
      image: '💼',
      technologies: ['React', 'Tailwind CSS', 'React Router', 'Responsive Design'],
      github: 'https://github.com/HayotovAbubakir',
      live: '/',
    },
  ];

  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
            Here are some of my recent projects. Each one represents my journey 
            in building scalable, user-friendly web applications with modern technologies.
          </p>
        </div>

        {/* Featured Project */}
        {featuredProject && (
          <div className="mb-20 animate-slide-in">
            <div className="relative bg-gradient-to-r from-sky-500 to-sky-600 rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 text-8xl opacity-10">
                {featuredProject.image}
              </div>
              <div className="relative p-8 md:p-12 md:grid md:grid-cols-2 md:gap-12 items-center">
                <div>
                  <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold mb-4">
                    Featured Project
                  </span>
                  <h2 className="text-4xl font-bold text-white mb-4">
                    {featuredProject.title}
                  </h2>
                  <p className="text-lg text-white/90 mb-6 leading-relaxed">
                    {featuredProject.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {featuredProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white/20 text-white rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={featuredProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white text-sky-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
                    >
                      <Github size={18} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Projects Grid */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">
            Other Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-gray-50 dark:bg-gray-800 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in"
              >
                {/* Project Image */}
                <div className="h-48 bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                  {project.image}
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-sky-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-900/20 rounded-lg transition-colors text-sm font-medium"
                    >
                      <ExternalLink size={16} />
                      Live
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-sm font-medium"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 bg-gray-50 dark:bg-gray-800 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Interested in a project?
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            I'm always open to discussing new projects and opportunities. Feel free to reach out!
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-sky-500 text-white rounded-lg font-semibold hover:bg-sky-600 transition-colors"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </main>
  );
};

export default Projects;
