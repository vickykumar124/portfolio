// import { useState } from "react";

// export default function Navbar() {

//   const [showIntro, setShowIntro] = useState(false);

//   return (
//     <nav className="fixed w-full bg-gray-900 shadow-lg z-50">
//       <div className="max-w-6xl mx-auto flex justify-between items-center p-4">


//         <h1
//           onClick={() => setShowIntro(!showIntro)}
//           className="text-xl font-bold text-blue-500 cursor-pointer hover:text-blue-400"
//         >
//           Vicky Kumar
//         </h1>

//         <div className="space-x-6 hidden md:block">
//           <a href="#about" className="hover:text-blue-400">About</a>
//           <a href="#skills" className="hover:text-blue-400">Skills</a>
//           <a href="#projects" className="hover:text-blue-400">Projects</a>
//           <a href="#contact" className="hover:text-blue-400">Contact</a>
//         </div>
//       </div>

//       {/* Intro Dropdown */}
//       {showIntro && (
//         <div className="bg-gray-800 text-center p-6">
//           <h2 className="text-2xl font-bold text-blue-400">
//             Hi, I'm Vicky Kumar 👋
//           </h2>
//           <p className="text-gray-300 mt-2">
//             Full Stack Developer skilled in React, Node.js, Express & MongoDB.
//             Passionate about building scalable web applications.
//           </p>
//         </div>
//       )}
//     </nav>
//   );
// }


import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showIntro, setShowIntro] = useState(false); // 👈 new state

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gray-900 shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4 relative">

        {/* Logo Click → Intro Toggle */}
        <h1
          className="text-xl font-bold text-blue-500 cursor-pointer"
          onClick={() => setShowIntro(!showIntro)}
        >
          Vicky Kumar
        </h1>

        {/* Desktop Menu */}
        <div className="space-x-8 hidden md:flex">
          {["about", "skills", "projects", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="relative group"
            >
              <span className="capitalize">{item}</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            ☰
          </button>
        </div>

        {/* Intro Popup */}
        {showIntro && (
          <div className="absolute top-16 left-4 bg-gray-800 p-6 rounded-lg shadow-xl w-80 animate-fadeIn">
            <h2 className="text-lg font-semibold text-blue-400 mb-2">
              Hello 👋
            </h2>
            <p className="text-gray-300 text-sm">
              I'm Vicky Kumar, a Computer Science Engineering student at 
              RRIT Bangalore. I build scalable full-stack web applications 
              using React, Node.js, Express & MongoDB.
            </p>
          </div>
        )}

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 text-center py-4 space-y-4">
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
}
