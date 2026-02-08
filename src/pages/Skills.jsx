import React from 'react';
import { Code2, Layers, Database, Zap } from 'lucide-react';

/**
 * Skills Page - Visual representation of technical skills
 * Uses progress bars and icons for better visual effect
 */
const Skills = () => {
  const skillsData = [
    {
      category: 'Frontend',
      icon: Code2,
      color: 'from-blue-400 to-blue-600',
      skills: [
        { name: 'HTML5', proficiency: 95 },
        { name: 'CSS3', proficiency: 95 },
        { name: 'SCSS', proficiency: 90 },
        { name: 'JavaScript', proficiency: 92 },
        { name: 'React', proficiency: 94 },
        { name: 'TypeScript', proficiency: 88 },
        { name: 'Bootstrap', proficiency: 90 },
        { name: 'Tailwind CSS', proficiency: 95 },
      ],
    },
    {
      category: 'UI/UX & Design',
      icon: Layers,
      color: 'from-purple-400 to-purple-600',
      skills: [
        { name: 'Responsive Design', proficiency: 95 },
        { name: 'Material-UI (MUI)', proficiency: 85 },
        { name: 'Figma', proficiency: 75 },
        { name: 'Accessibility (WCAG)', proficiency: 88 },
        { name: 'UI/UX Principles', proficiency: 88 },
      ],
    },
    {
      category: 'Backend & Database',
      icon: Database,
      color: 'from-green-400 to-green-600',
      skills: [
        { name: 'Firebase', proficiency: 85 },
        { name: 'Supabase', proficiency: 82 },
        { name: 'MySQL', proficiency: 80 },
        { name: 'REST APIs', proficiency: 90 },
        { name: 'Node.js', proficiency: 75 },
      ],
    },
    {
      category: 'Tools & Libraries',
      icon: Zap,
      color: 'from-orange-400 to-orange-600',
      skills: [
        { name: 'React Router', proficiency: 92 },
        { name: 'Vite', proficiency: 88 },
        { name: 'Git', proficiency: 90 },
        { name: 'npm/yarn', proficiency: 88 },
        { name: 'VS Code', proficiency: 95 },
        { name: 'Chrome DevTools', proficiency: 92 },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
            Here's an overview of my technical expertise and proficiency levels 
            in various programming languages, frameworks, and tools.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {skillsData.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${category.color} p-1 rounded-xl animate-slide-in`}
              >
                <div className="bg-white dark:bg-gray-800 rounded-lg p-8">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-8">
                    <div
                      className={`bg-gradient-to-br ${category.color} p-3 rounded-lg`}
                    >
                      <Icon size={24} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {category.category}
                    </h2>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-6">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                            {skill.name}
                          </h3>
                          <span className="text-sm font-bold text-sky-600 dark:text-sky-400">
                            {skill.proficiency}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                          <div
                            className={`bg-gradient-to-r ${category.color} h-full rounded-full transition-all duration-500 ease-out`}
                            style={{
                              width: `${skill.proficiency}%`,
                              animation: `loadBar 0.8s ease-out`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { number: '13+', label: 'Technologies' },
            { number: '6+', label: 'Projects' },
            { number: '3+', label: 'Years Experience' },
            { number: '95%', label: 'Avg. Proficiency' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-sky-50 to-sky-100 dark:from-sky-900/30 dark:to-sky-800/30 border border-sky-200 dark:border-sky-700 rounded-lg p-6 text-center animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="text-4xl font-bold text-sky-600 dark:text-sky-400 mb-2">
                {stat.number}
              </p>
              <p className="text-gray-700 dark:text-gray-300 font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-20 bg-gray-50 dark:bg-gray-800 rounded-lg p-12 animate-slide-in">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Additional Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Web Performance', desc: 'Optimizing load times and rendering performance' },
              { title: 'SEO', desc: 'Search engine optimization and meta tags' },
              { title: 'Testing', desc: 'Unit testing and integration testing' },
              { title: 'Problem Solving', desc: 'Debugging and troubleshooting complex issues' },
              { title: 'Version Control', desc: 'Git and collaborative development workflows' },
              { title: 'Responsive Design', desc: 'Mobile-first and cross-browser compatibility' },
            ].map((skill, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-lg dark:hover:shadow-lg dark:hover:shadow-sky-500/10 transition-shadow"
              >
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  {skill.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Section */}
        <div className="mt-20 bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg p-12 text-center text-white animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Always Learning</h2>
          <p className="text-xl text-sky-100 max-w-2xl mx-auto mb-8">
            I'm constantly expanding my skillset and staying updated with the latest 
            frontend technologies and best practices in web development.
          </p>
          <p className="text-sm text-sky-200">
            Currently exploring: Web3, Advanced TypeScript patterns, Performance optimization
          </p>
        </div>
      </div>
    </main>
  );
};

export default Skills;
