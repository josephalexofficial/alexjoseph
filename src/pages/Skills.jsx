import { useState, useEffect } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
      color: "from-primary to-blue-500",
      skills: [
        { name: "React", level: 90, icon: <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><path d="M12 1c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7z"/></svg> },
        { name: "JavaScript", level: 95, icon: <div className="w-3 h-3 bg-yellow-500 rounded"></div> },
        { name: "HTML/CSS", level: 90, icon: <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 5l1.5 15L12 22l8.5-2L22 5 12 2z"/></svg> },
        { name: "Tailwind CSS", level: 85, icon: <div className="w-3 h-3 bg-cyan-500 rounded"></div> },
        { name: "Vue.js", level: 75, icon: <div className="w-3 h-3 bg-green-500 rounded"></div> },
      ]
    },
    {
      title: "Backend Development",
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h6a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h6a2 2 0 002-2v-4a2 2 0 00-2-2m8-8a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2V4z" /></svg>,
      color: "from-blue-500 to-primary",
      skills: [
        { name: "Node.js", level: 85, icon: <div className="w-3 h-3 bg-green-600 rounded"></div> },
        { name: "Python", level: 80, icon: <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.26-.02.2-.01h4.22l.15-.02.14-.07.13-.06.09-.08.08-.08.05-.08.03-.07.01-.05.01-.07V3.23l.05-.2.02-.14.01-.13.02-.12.01-.08.03-.06.05-.06.05-.05.08-.05.08-.03.1-.02.07-.01H14.25zm-2.32 9.04c-.74 0-1.33.6-1.33 1.34 0 .74.59 1.34 1.33 1.34.74 0 1.33-.6 1.33-1.34 0-.74-.59-1.34-1.33-1.34z"/></svg> },
        { name: "Express.js", level: 85, icon: <div className="w-3 h-3 bg-gray-700 rounded"></div> },
        { name: "MongoDB", level: 75, icon: <div className="w-3 h-3 bg-green-500 rounded"></div> },
        { name: "PostgreSQL", level: 70, icon: <div className="w-3 h-3 bg-blue-700 rounded"></div> },
      ]
    },
    {
      title: "Design & Tools",
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      color: "from-primary to-blue-600",
      skills: [
        { name: "Figma", level: 85, icon: <svg className="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 24 24"><path d="M15.5 12a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0z"/><path d="M8.5 8.5a3.5 3.5 0 117 0 3.5 3.5 0 01-7 0z"/></svg> },
        { name: "Adobe Creative Suite", level: 80, icon: <div className="w-3 h-3 bg-red-600 rounded"></div> },
        { name: "Git", level: 90, icon: <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 24 24"><path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/></svg> },
        { name: "Docker", level: 70, icon: <div className="w-3 h-3 bg-blue-600 rounded"></div> },
        { name: "AWS", level: 65, icon: <div className="w-3 h-3 bg-orange-500 rounded"></div> },
      ]
    }
  ];

  return (
    <div className="h-full bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-32 right-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-purple-200/20 rounded-full blur-2xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10 pt-12 md:pt-14 pb-4 md:pb-6 md:flex md:flex-col md:h-full">
        <div className="text-center mb-4">
          <div className="inline-block">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-primary mb-2 leading-normal pb-2">
              My Skills
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 mx-auto rounded-full"></div>
          </div>
          <p className="text-base text-gray-800 md:text-gray-700 max-w-2xl mx-auto mt-3 font-semibold md:font-medium">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="md:flex-1 md:flex md:flex-col md:justify-start md:max-h-full md:overflow-hidden">
          <div className="grid lg:grid-cols-3 gap-5">
            {skillCategories.map((category, index) => (
              <div key={index} className="group bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-6 border border-white/40 hover:-translate-y-2 hover:scale-105 relative overflow-hidden">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className={`w-32 h-32 bg-gradient-to-br ${category.color} rounded-full blur-3xl -top-16 -right-16`}></div>
                </div>
                
                <div className="text-center mb-4 relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-2xl mx-auto mb-3 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300`}>
                    {category.icon}
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 mb-2">
                    {category.title}
                  </h2>
                  <div className={`w-12 h-0.5 bg-gradient-to-r ${category.color} mx-auto rounded-full`}></div>
                </div>
                
                <div className="space-y-4 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="group/skill">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-5 h-5 group-hover/skill:scale-110 transition-transform duration-200">
                            {skill.icon}
                          </div>
                          <span className="font-bold text-gray-800 group-hover/skill:text-gray-900 transition-colors text-sm">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-gray-600 bg-gray-200/90 backdrop-blur-sm px-2 py-1 rounded-full group-hover/skill:bg-gray-300/90 transition-colors">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-300/80 rounded-full h-2.5 overflow-hidden shadow-inner">
                        <div
                          className={`bg-gradient-to-r ${category.color} h-2.5 rounded-full transition-all duration-1000 ease-out transform origin-left relative shadow-sm`}
                          style={{ 
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${index * 200 + skillIndex * 100}ms`
                          }}
                        >
                          <div className="absolute inset-0 bg-white/30 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Skills;
