import { useState, useEffect } from 'react';
import profileImage from '../assets/profile.jpg';

const Home = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const texts = ['Software Engineer', 'Graphic Designer', 'Tech Entrepreneur'];
    const timeout = setTimeout(() => {
      const currentFullText = texts[currentIndex];

      if (!isDeleting) {
        // Typing
        if (charIndex < currentFullText.length) {
          setCurrentText(currentFullText.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        // Deleting
        if (charIndex > 0) {
          setCurrentText(currentFullText.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setCurrentIndex((currentIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? 75 : 120);

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, charIndex, isDeleting]);


  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 relative overflow-hidden">
      {/* Enhanced Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-bounce delay-500"></div>
        <div className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-blue-400/10 rounded-full blur-xl animate-pulse delay-700"></div>
        {/* Floating particles */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-primary/30 rounded-full animate-ping delay-300"></div>
        <div className="absolute top-32 right-20 w-1 h-1 bg-blue-400/40 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-40 left-1/3 w-1.5 h-1.5 bg-primary/25 rounded-full animate-ping delay-500"></div>
      </div>
      
      <div className="max-w-6xl mx-auto text-center relative z-10 flex flex-col justify-center h-[calc(100vh-4rem)] xs:h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-3rem)] py-2 xs:py-3 sm:py-4 md:py-6 lg:py-8 px-3 xs:px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="space-y-3 xs:space-y-4 sm:space-y-4 md:space-y-5 lg:space-y-6 xl:space-y-7">
          {/* Enhanced Profile Photo with professional styling */}
          <div className="relative mb-3 sm:mb-2">
            {/* Professional ring around photo */}
            <div className="absolute inset-0 w-32 h-32 xs:w-36 xs:h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-60 lg:h-60 xl:w-68 xl:h-68 mx-auto rounded-full bg-gradient-to-r from-primary via-blue-500 to-primary animate-spin-slow opacity-20"></div>
            
            <div className="w-28 h-28 xs:w-32 xs:h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64 rounded-full mx-auto shadow-2xl backdrop-blur-sm border-4 border-white/30 relative overflow-hidden group transform transition-all duration-500 hover:scale-105">
              <img 
                src={profileImage} 
                alt="Alex Joseph - Professional Profile Photo" 
                className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-primary/5 to-primary/15 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              
              {/* Professional status indicator */}
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
          
          <div className="space-y-2 xs:space-y-3 sm:space-y-2">
            {/* Professional greeting with enhanced typography */}
            <div className="mb-2 xs:mb-3 sm:mb-2">
              <p className="text-xs xs:text-sm sm:text-sm text-gray-700 font-semibold mb-1 xs:mb-2 tracking-wider uppercase bg-white/20 backdrop-blur-sm px-3 xs:px-4 py-1 xs:py-1.5 rounded-full inline-block border border-white/30">
                Welcome to my digital space
              </p>
              <h1 className="text-2xl xs:text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900 mb-1 xs:mb-2 sm:mb-2 leading-tight drop-shadow-lg">
                Hi, I'm <span className="block sm:inline text-primary drop-shadow-md">
                  Alex Joseph
                </span>
              </h1>
            </div>
            
            <div className="text-lg xs:text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-700 mb-1 xs:mb-2 h-10 xs:h-12 sm:h-12 md:h-14 lg:h-16 xl:h-18 flex items-center justify-center leading-relaxed bg-white/10 backdrop-blur-sm rounded-lg xs:rounded-xl sm:rounded-2xl border border-white/20 mx-1 xs:mx-2 sm:mx-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500 leading-relaxed drop-shadow-sm">
                {currentText}
              </span>
              <span className="animate-pulse text-primary ml-1 drop-shadow-sm">|</span>
            </div>
          </div>
          
          
          {/* Enhanced CTA buttons */}
          <div className="mt-4 xs:mt-5 sm:mt-4">
            <div className="flex flex-col sm:flex-row gap-3 xs:gap-4 sm:gap-4 justify-center items-center px-2 xs:px-3 sm:px-2">
            <a
              href="#contact"
              className="group relative bg-gradient-to-r from-primary to-blue-600 text-white px-6 xs:px-8 py-2.5 xs:py-3 sm:px-6 sm:py-2.5 rounded-lg xs:rounded-xl sm:rounded-xl font-bold text-sm xs:text-base sm:text-base hover:from-blue-600 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 overflow-hidden w-full sm:w-auto max-w-xs xs:max-w-sm"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 w-full">
                <span>Hire Me</span>
                <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
            </a>

            {/* Mouse scroll indicator - Between buttons on desktop */}
            <div className="hidden sm:flex flex-col items-center space-y-2">
              <span className="text-xs text-gray-600 font-medium">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center bg-white/20 backdrop-blur-sm">
                <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
              </div>
            </div>
            
            <a
              href="#projects"
              className="group relative border-2 border-primary text-primary px-6 xs:px-8 py-2.5 xs:py-3 sm:px-6 sm:py-2.5 rounded-lg xs:rounded-xl sm:rounded-xl font-bold text-sm xs:text-base sm:text-base hover:bg-primary hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 backdrop-blur-sm bg-white/80 w-full sm:w-auto max-w-xs xs:max-w-sm"
            >
              <span className="flex items-center justify-center gap-2 w-full">
                <span>View Work</span>
                <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </span>
            </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
