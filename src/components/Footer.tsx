import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Left Section - Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">Lutfia Mohammed</h3>
            <p className="text-gray-400">Frontend Developer</p>
          </div>

          {/* Center Section - Social Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-700 hover:bg-slate-600 rounded-full transition-colors duration-300 hover:scale-110 transform"
              title="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-700 hover:bg-blue-600 rounded-full transition-colors duration-300 hover:scale-110 transform"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:lutfiamohammed23@gmail.com"
              className="p-3 bg-slate-700 hover:bg-emerald-600 rounded-full transition-colors duration-300 hover:scale-110 transform"
              title="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Right Section - Back to Top */}
          <div className="text-center md:text-right">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-300 hover:scale-105 transform"
            >
              <ArrowUp size={16} />
              Back to Top
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p className="mb-4 md:mb-0">
              © {currentYear} Lutfia Mohammed. All rights reserved.
            </p>
            <p className="flex items-center gap-1">
              Made with <Heart size={16} className="text-red-500" /> using React & Tailwind CSS
            </p>
          </div>
        </div>

        {/* Additional Links */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            This portfolio showcases my passion for creating beautiful, functional web applications.
            <br />
            Let's build something amazing together!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;