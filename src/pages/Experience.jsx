import React from 'react';
import { Briefcase, Award, Code, Users } from 'lucide-react';

/**
 * Experience Page - Timeline of work, projects, and achievements
 * Visual timeline format for easy navigation
 */
const Experience = () => {
  const experiences = [
    {
      id: 1,
      type: 'work',
      title: 'Freelance Frontend Developer',
      company: 'Self-Employed',
      period: '2023 - Present',
      description:
        'Developing responsive web applications with React and modern CSS frameworks. Collaborating with clients to deliver high-quality, user-centric solutions. Working with APIs and backend services to create full-featured applications.',
      icon: Briefcase,
      achievements: [
        'Completed 6+ client projects with 100% satisfaction',
        'Specialized in React and Tailwind CSS implementations',
        'Integrated Firebase and Supabase for real-time features',
      ],
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 2,
      type: 'project',
      title: 'E-commerce Platform Development',
      company: 'Personal Project',
      period: '2023',
      description:
        'Built a complete e-commerce platform with product management, shopping cart, and secure checkout. Implemented user authentication with Firebase and payment integration with Stripe.',
      icon: Code,
      achievements: [
        'Full-stack development with React and Node.js',
        'Firebase authentication and real-time database',
        'Responsive design for all device sizes',
      ],
      color: 'from-purple-400 to-purple-600',
    },
    {
      id: 3,
      type: 'project',
      title: 'Task Management System',
      company: 'Team Collaboration Project',
      period: '2023',
      description:
        'Developed a collaborative task management application with real-time updates and user roles. Implemented role-based access control and real-time notifications using WebSockets.',
      icon: Users,
      achievements: [
        'Real-time synchronization across multiple users',
        'Role-based access control system',
        'Advanced filtering and search capabilities',
      ],
      color: 'from-green-400 to-green-600',
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Web Development Certification',
      company: 'Professional Development',
      period: '2022-2023',
      description:
        'Completed comprehensive web development training covering HTML5, CSS3, JavaScript, React, TypeScript, and modern web technologies. Mastered responsive design and frontend best practices.',
      icon: Award,
      achievements: [
        'Mastered React and TypeScript fundamentals',
        'Learned Tailwind CSS and Bootstrap',
        'Explored Firebase and database design',
      ],
      color: 'from-orange-400 to-orange-600',
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experience & Timeline
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            My professional journey, projects, and key milestones in web development.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line (vertical) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-sky-400 via-sky-500 to-sky-600" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;
              return (
                <div
                  key={experience.id}
                  className={`relative animate-slide-in md:w-1/2 ${
                    index % 2 === 0 ? 'md:ml-0 md:pr-12' : 'md:ml-auto md:pl-12'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Timeline dot */}
                  <div className="absolute top-6 hidden md:block">
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${experience.color} rounded-full flex items-center justify-center text-white shadow-lg`}
                      style={{
                        right: index % 2 === 0 ? '-4rem' : 'auto',
                        left: index % 2 === 1 ? '-4rem' : 'auto',
                      }}
                    >
                      <Icon size={22} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {experience.title}
                        </h3>
                        <p className="text-sm text-sky-600 dark:text-sky-400 font-semibold">
                          {experience.company}
                        </p>
                      </div>
                    </div>

                    {/* Period */}
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4">
                      📅 {experience.period}
                    </p>

                    {/* Description */}
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                      {experience.description}
                    </p>

                    {/* Achievements */}
                    <div className="bg-white/50 dark:bg-white/5 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">
                        Key Achievements:
                      </h4>
                      <ul className="space-y-2">
                        {experience.achievements.map((achievement, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2"
                          >
                            <span className="text-sky-500 font-bold mt-0.5">✓</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
          {[
            {
              number: '3+',
              label: 'Years of Fresh Experience',
              desc: 'Continuously growing and learning new technologies',
            },
            {
              number: '6+',
              label: 'Successful Projects',
              desc: 'Delivered high-quality solutions for various clients',
            },
            {
              number: '100%',
              label: 'Client Satisfaction',
              desc: 'Committed to delivering exceptional results',
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-sky-50 to-sky-100 dark:from-sky-900/30 dark:to-sky-800/30 border border-sky-200 dark:border-sky-700 rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
            >
              <p className="text-4xl font-bold text-sky-600 dark:text-sky-400 mb-2">
                {stat.number}
              </p>
              <p className="font-bold text-gray-900 dark:text-white mb-2">
                {stat.label}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Future Goals */}
        <div className="mt-20 bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg p-12 text-white animate-slide-in">
          <h2 className="text-3xl font-bold mb-4">Looking Forward</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Advanced TypeScript',
                desc: 'Mastering advanced TS patterns and type system',
              },
              {
                title: 'Full-Stack Development',
                desc: 'Strengthening backend skills with Node.js & databases',
              },
              {
                title: 'Performance Optimization',
                desc: 'Specializing in web performance and optimization',
              },
            ].map((goal, index) => (
              <div key={index}>
                <h3 className="font-bold text-lg mb-2">{goal.title}</h3>
                <p className="text-sky-100 text-sm">{goal.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Experience;
