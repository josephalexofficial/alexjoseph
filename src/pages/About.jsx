const About = () => {
  return (
    <div className="h-full bg-gradient-to-br from-white via-blue-50/30 to-slate-100 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-40 left-10 w-40 h-40 bg-blue-200/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10 pt-12 md:pt-14 pb-4 md:pb-6 md:flex md:flex-col md:h-full">
        <div className="text-center mb-4">
          <div className="inline-block">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-primary mb-2">
              About Me
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 mx-auto rounded-full"></div>
          </div>
        </div>

        <div className="md:flex-1 md:flex md:flex-col md:justify-start md:max-h-full md:overflow-hidden">
          <div className="bg-white/98 md:bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-white/40 md:border-white/30">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5 text-center">
              Hello! I'm Alex Joseph
            </h2>
            
            <div className="grid md:grid-cols-2 gap-5 items-center mb-5">
              <div className="space-y-4">
                <div className="group">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                    <p className="text-gray-900 md:text-gray-800 leading-relaxed text-base font-medium md:font-normal">
                      I'm a passionate <span className="font-bold text-primary">software engineer</span> with a keen eye for design and a drive for entrepreneurship. 
                      With years of experience in building modern web applications, I specialize in creating 
                      user-friendly solutions that make a real impact.
                    </p>
                  </div>
                </div>
                
                <div className="group">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                    <p className="text-gray-900 md:text-gray-800 leading-relaxed text-base font-medium md:font-normal">
                      My journey in technology started with a curiosity about how things work, and it has evolved 
                      into a career focused on <span className="font-bold text-primary">innovation and problem-solving</span>. I believe in the power of technology 
                      to transform ideas into reality.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="group">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                    <p className="text-gray-900 md:text-gray-800 leading-relaxed text-base font-medium md:font-normal">
                      When I'm not coding, you can find me exploring new <span className="font-bold text-primary">design trends</span>, working on entrepreneurial 
                      ventures, or learning about emerging technologies that could shape the future.
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-primary/5 to-blue-50 p-4 rounded-2xl border border-primary/10">
                  <h3 className="text-lg font-bold text-primary mb-2">My Mission</h3>
                  <p className="text-gray-900 md:text-gray-800 leading-relaxed font-semibold md:font-medium text-sm">
                    To bridge the gap between creative design and functional technology, 
                    creating digital experiences that are both beautiful and meaningful.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="group text-center p-3 bg-gradient-to-br from-white to-blue-50/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50 hover:-translate-y-1">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-500 rounded-2xl mx-auto mb-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-primary mb-1">5+ Years</h3>
                <p className="text-gray-800 md:text-gray-700 font-bold md:font-semibold text-xs">Software Development Experience</p>
              </div>
              
              <div className="group text-center p-3 bg-gradient-to-br from-white to-indigo-50/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50 hover:-translate-y-1">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl mx-auto mb-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-indigo-600 mb-1">50+</h3>
                <p className="text-gray-800 md:text-gray-700 font-bold md:font-semibold text-xs">Completed Projects</p>
              </div>
              
              <div className="group text-center p-3 bg-gradient-to-br from-white to-green-50/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50 hover:-translate-y-1">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl mx-auto mb-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-green-600 mb-1">Global</h3>
                <p className="text-gray-800 md:text-gray-700 font-bold md:font-semibold text-xs">Happy Clients Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
