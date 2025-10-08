import whimseytech from '../assets/whimseytech.png';
import gladyserude from '../assets/gladyserude.jpg';
import dynamicpictures from '../assets/dynamicpictures.jpg';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "WhimseyTech",
      description: "A comprehensive tech company platform offering cutting-edge web development, mobile app solutions, and creative design services. From innovative software solutions to strategic tech consultation, bringing digital dreams to life.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: whimseytech,
      demoLink: "https://whimseytech.vercel.app",
      codeLink: "#",
      category: "Full Stack",
      featured: true
    },
    {
      id: 2,
      title: "Gladys Erude Organization",
      description: "A purpose-driven nonprofit website for a 501(c)(3) organization empowering women and children in underserved Kenyan communities. Built to amplify their mission and connect donors with meaningful impact across two continents.",
      technologies: ["Vue.js", "Express.js", "Socket.io", "PostgreSQL"],
      image: gladyserude,
      demoLink: "https://gladyserudeorganization.netlify.app/",
      codeLink: "#",
      category: "Frontend",
      featured: false
    },
    {
      id: 3,
      title: "Dynamic Pictures Media Ltd",
      description: "A stunning visual showcase for a creative media company specializing in professional photography, videography, and digital marketing. Transforming client visions into captivating visual stories that engage and inspire.",
      technologies: ["React", "Chart.js", "OpenWeather API", "Tailwind CSS"],
      image: dynamicpictures,
      demoLink: "https://dynamicmedia.netlify.app/",
      codeLink: "#",
      category: "Frontend",
      featured: true
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description: "An analytics dashboard for social media metrics with data visualization, reporting features, and automated insights generation.",
      technologies: ["Python", "Django", "D3.js", "Redis"],
      image: "https://via.placeholder.com/400x250/8b5cf6/ffffff?text=Social+Analytics",
      demoLink: "#",
      codeLink: "#",
      category: "Data Science",
      featured: false
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website built with React and Tailwind CSS, featuring smooth animations and optimized performance.",
      technologies: ["React", "Tailwind CSS", "Vite", "Framer Motion"],
      image: "https://via.placeholder.com/400x250/ef4444/ffffff?text=Portfolio+Website",
      demoLink: "#",
      codeLink: "#",
      category: "Frontend",
      featured: false
    },
    {
      id: 6,
      title: "Fitness Tracker",
      description: "A comprehensive fitness tracking application with workout logging, progress visualization, and personalized recommendations.",
      technologies: ["React Native", "Firebase", "Chart.js", "Redux"],
      image: "https://via.placeholder.com/400x250/06b6d4/ffffff?text=Fitness+Tracker",
      demoLink: "#",
      codeLink: "#",
      category: "Mobile",
      featured: true
    }
  ];

  // Show only first 3 projects
  const displayedProjects = projects.slice(0, 3);

  return (
    <div className="h-full bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 right-32 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-32 w-40 h-40 bg-blue-200/20 rounded-full blur-2xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10 pt-12 pb-6 md:flex md:flex-col md:h-full">
        <div className="text-center mb-6">
          <div className="inline-block">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-primary mb-2 leading-normal pb-2">
              Projects
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 mx-auto rounded-full"></div>
          </div>
          <p className="text-base text-gray-800 md:text-gray-700 max-w-2xl mx-auto mt-3 font-semibold md:font-medium">
            A showcase of projects demonstrating my skills in various technologies
          </p>
        </div>

        {/* Featured Projects */}
        <div className="md:flex-1 md:flex md:flex-col md:justify-start md:max-h-full md:overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {displayedProjects.map((project) => (
              <div key={project.id} className="group bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl hover:shadow-2xl overflow-hidden transition-all duration-500 border border-white/40 hover:-translate-y-2 hover:scale-105 flex flex-col h-full">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="bg-primary text-white px-2 py-0.5 rounded-full text-xs font-semibold">
                      {project.id === 1 && "Full Stack"}
                      {project.id === 2 && "Full Stack"}
                      {project.id === 3 && "Frontend"}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-700 mb-4 leading-relaxed text-sm font-medium flex-grow">
                    {project.description}
                  </p>

                  <div className="flex mt-auto">
                    <a
                      href={project.demoLink}
                      className="w-full bg-gradient-to-r from-primary to-blue-600 text-white text-center py-2 px-4 rounded-lg font-bold text-xs hover:from-blue-600 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* View More Button */}
          <div className="text-center mt-4">
            <button 
              onClick={() => {
                const projectsSection = document.getElementById('projects');
                if (projectsSection) {
                  projectsSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="group bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:from-blue-600 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105"
            >
              <span className="flex items-center gap-2">
                View More Projects
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Projects;
