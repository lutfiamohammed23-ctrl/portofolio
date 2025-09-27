import { ExternalLink, Github, Eye } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Dashboard",
      description: "A comprehensive admin dashboard for managing products, orders, and analytics with real-time data visualization.",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
      liveUrl: "https://demo.example.com",
      githubUrl: "https://github.com/username/project1",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative project management tool with drag-and-drop functionality, team collaboration, and progress tracking.",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "Shadcn/ui"],
      liveUrl: "https://demo.example.com",
      githubUrl: "https://github.com/username/project2",
      featured: true
    },
    {
      id: 3,
      title: "Weather Forecast App",
      description: "A beautiful weather application with location-based forecasts, interactive maps, and detailed weather metrics.",
      image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg",
      technologies: ["React", "Weather API", "CSS Modules", "Framer Motion"],
      liveUrl: "https://demo.example.com",
      githubUrl: "https://github.com/username/project3",
      featured: false
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing modern design principles with smooth animations and clean code.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg",
      technologies: ["Vite", "React", "Tailwind CSS", "Lucide Icons"],
      liveUrl: "https://demo.example.com",
      githubUrl: "https://github.com/username/project4",
      featured: false
    },
    {
      id: 5,
      title: "Social Media Dashboard",
      description: "A comprehensive social media analytics platform with engagement tracking and performance insights.",
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg",
      technologies: ["Vue.js", "D3.js", "Node.js", "MongoDB"],
      liveUrl: "https://demo.example.com",
      githubUrl: "https://github.com/username/project5",
      featured: false
    },
    {
      id: 6,
      title: "Fitness Tracker",
      description: "A mobile-first fitness application with workout tracking, progress monitoring, and social features.",
      image: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg",
      technologies: ["React Native", "Firebase", "Redux", "Expo"],
      liveUrl: "https://demo.example.com",
      githubUrl: "https://github.com/username/project6",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent work, featuring web applications built with modern technologies and best practices
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 ${
                project.featured ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Overlay Buttons */}
                <div className="absolute inset-0 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
                    title="View Live Demo"
                  >
                    <Eye size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-800 hover:bg-slate-900 text-white rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
                    title="View Source Code"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-slate-800 group-hover:text-blue-600 transition-colors duration-200">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 hover:border-gray-400 text-gray-700 hover:text-slate-800 text-sm font-medium rounded-lg transition-colors duration-200"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Projects */}
        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white font-medium rounded-lg transition-colors duration-200"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;