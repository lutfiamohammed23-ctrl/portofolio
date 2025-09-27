import { User, Code, Coffee, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get to know me better - my background, interests, and what drives my passion for development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center mx-auto lg:mx-0">
                <User size={120} className="text-white" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-emerald-500 rounded-full p-4">
                <Code size={32} className="text-white" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-slate-800 mb-4">
              Hello! I'm Lutfia, a passionate frontend developer
            </h3>
            
            <p className="text-gray-600 leading-relaxed">
              I'm a Information Technology graduate with 3+ years of experience creating engaging web applications. 
              My journey started with a curiosity about how websites work, and it has evolved into a passion 
              for crafting intuitive user experiences.
            </p>

            <p className="text-gray-600 leading-relaxed">
              I specialize in modern JavaScript frameworks and have worked across various industries including 
              e-commerce, fintech, and healthcare. I believe great software should be both functional and 
              beautiful, solving real problems while delighting users.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <Code className="text-blue-600" size={24} />
                </div>
                <h4 className="font-semibold text-slate-800">3+ Years</h4>
                <p className="text-sm text-gray-600">Experience</p>
              </div>
              
              <div className="text-center p-4 bg-emerald-50 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <Coffee className="text-emerald-600" size={24} />
                </div>
                <h4 className="font-semibold text-slate-800">10+ Projects</h4>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <Heart className="text-purple-600" size={24} />
                </div>
                <h4 className="font-semibold text-slate-800">Clean Code</h4>
                <p className="text-sm text-gray-600">Philosophy</p>
              </div>
            </div>

            {/* Interests */}
            <div className="pt-6">
              <h4 className="font-semibold text-slate-800 mb-3">When I'm not coding:</h4>
              <div className="flex flex-wrap gap-3">
                {['Photography', 'Rock Climbing', 'Coffee Brewing', 'Open Source', 'Teaching'].map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors duration-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;