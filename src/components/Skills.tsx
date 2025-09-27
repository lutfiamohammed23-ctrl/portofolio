import { Code2, Palette, Database, Globe, Smartphone, Github as Git, Users, Lightbulb, MessageSquare, Target } from 'lucide-react';

const Skills = () => {
  const technicalSkills = [
    {
      category: "Frontend Development",
      icon: <Code2 className="text-blue-600" size={24} />,
      skills: [
        { name: "JavaScript/TypeScript", level: 95 },
        { name: "React & Next.js", level: 90 },
        { name: "Vue.js", level: 85 },
        { name: "HTML5 & CSS3", level: 95 }
      ]
    },
    {
      category: "Styling & Design",
      icon: <Palette className="text-purple-600" size={24} />,
      skills: [
        { name: "Tailwind CSS", level: 90 },
        { name: "Sass/SCSS", level: 85 },
        { name: "CSS Modules", level: 80 },
        { name: "Styled Components", level: 75 }
      ]
    },
    {
      category: "Backend & Database",
      icon: <Database className="text-emerald-600" size={24} />,
      skills: [
        { name: "Node.js", level: 80 },
        { name: "PostgreSQL", level: 75 },
        { name: "MongoDB", level: 70 },
        { name: "Supabase", level: 85 }
      ]
    },
    {
      category: "Tools & Platforms",
      icon: <Globe className="text-orange-600" size={24} />,
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Vite & Webpack", level: 85 },
        { name: "Figma", level: 80 },
        { name: "Docker", level: 70 }
      ]
    }
  ];

  const softSkills = [
    {
      icon: <Users className="text-blue-600" size={32} />,
      title: "Team Collaboration",
      description: "Strong communication skills and experience working in agile development teams"
    },
    {
      icon: <Lightbulb className="text-yellow-600" size={32} />,
      title: "Problem Solving",
      description: "Analytical thinking and creative approach to finding efficient solutions"
    },
    {
      icon: <MessageSquare className="text-emerald-600" size={32} />,
      title: "Communication",
      description: "Clear technical communication with both technical and non-technical stakeholders"
    },
    {
      icon: <Target className="text-purple-600" size={32} />,
      title: "Project Management",
      description: "Experience leading projects from conception to deployment with attention to detail"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Skills & Expertise</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and professional capabilities
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-slate-800 mb-8 text-center">Technical Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technicalSkills.map((category, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center gap-3 mb-6">
                  {category.icon}
                  <h4 className="font-semibold text-slate-800">{category.category}</h4>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                        <span className="text-sm text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-2xl font-semibold text-slate-800 mb-8 text-center">Professional Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {softSkills.map((skill, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4 group-hover:bg-blue-50 transition-colors duration-300">
                  {skill.icon}
                </div>
                <h4 className="font-semibold text-slate-800 mb-3">{skill.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Technologies */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-slate-800 mb-8">Technologies I Work With</h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Node.js', 
              'Tailwind CSS', 'Sass', 'PostgreSQL', 'MongoDB', 'Git', 'Docker',
              'Figma', 'Vite', 'Webpack', 'Jest', 'Cypress', 'Storybook'
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;