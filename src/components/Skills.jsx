// export default function Skills() {
//   const frontend = [
//     "HTML",
//     "CSS",
//     "JavaScript",
//     "React",
//     "Tailwind CSS"
//   ]

//   const backend = [
//     "Node.js",
//     "Express.js",
//     "REST API",
//     "MVC Architecture",
//     "MongoDB",
//     "JWT Authentication",
//     "Middleware"
//   ]

//   return (
//     <section id="skills" className="py-20 px-6 bg-gray-900">
//       <h2 className="text-3xl font-bold mb-12 text-center text-blue-500">
//         Skills
//       </h2>

//       {/* Frontend */}
//       <div className="max-w-4xl mx-auto mb-12">
//         <h3 className="text-xl font-semibold mb-6 text-center text-gray-300">
//           Frontend
//         </h3>
//         <div className="flex flex-wrap justify-center gap-4">
//           {frontend.map((skill, index) => (
//             <div
//               key={index}
//               className="px-6 py-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition"
//             >
//               {skill}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Backend */}
//       <div className="max-w-4xl mx-auto">
//         <h3 className="text-xl font-semibold mb-6 text-center text-gray-300">
//           Backend
//         </h3>
//         <div className="flex flex-wrap justify-center gap-4">
//           {backend.map((skill, index) => (
//             <div
//               key={index}
//               className="px-6 py-2 bg-gray-800 rounded-lg hover:bg-green-600 transition"
//             >
//               {skill}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }



// import { useState } from "react"

// export default function Skills() {

//   const [selectedSkill, setSelectedSkill] = useState(null)

//   const frontend = [
//     {
//       name: "HTML",
//       file: "html.pdf",
//       notes: "HTML structures web pages using semantic tags, forms and tables."
//     },
//     {
//       name: "CSS",
//       file: "css.pdf",
//       notes: "CSS styles web pages. Includes Flexbox, Grid and responsive design."
//     },
//     {
//       name: "JavaScript",
//       file: "javascript.pdf",
//       notes: "JavaScript adds interactivity. Covers DOM, Events, Async/Await."
//     },
//     {
//       name: "React",
//       file: "react.pdf",
//       notes: "React is a component-based UI library using hooks and state."
//     },
//     {
//       name: "Tailwind CSS",
//       file: "tailwind.pdf",
//       notes: "Tailwind is a utility-first CSS framework for fast UI development."
//     }
//   ]

//   const backend = [
//     {
//       name: "Node.js",
//       file: "node.pdf",
//       notes: "Node.js runs JavaScript on the server using event-driven architecture."
//     },
//     {
//       name: "Express.js",
//       file: "express.pdf",
//       notes: "Express.js is a minimal framework for building REST APIs."
//     },
//     {
//       name: "REST API",
//       file: "restapi.pdf",
//       notes: "REST APIs use HTTP methods like GET, POST, PUT and DELETE."
//     },
//     {
//       name: "MVC Architecture",
//       file: "mvc.pdf",
//       notes: "MVC separates application into Model, View and Controller."
//     },
//     {
//       name: "MongoDB",
//       file: "mongodb.pdf",
//       notes: "MongoDB is a NoSQL database storing JSON-like documents."
//     },
//     {
//       name: "JWT Authentication",
//       file: "jwt.pdf",
//       notes: "JWT is used for secure authentication and protected routes."
//     },
//     {
//       name: "Middleware",
//       file: "middleware.pdf",
//       notes: "Middleware functions process requests before response is sent."
//     }
//   ]

//   return (
//     <section id="skills" className="pt-32 pb-20 px-6 bg-gray-900 text-white">

//       <h2 className="text-3xl font-bold mb-12 text-center text-blue-500">
//         Skills
//       </h2>

//       {/* Frontend Section */}
//       <div className="max-w-5xl mx-auto mb-12">
//         <h3 className="text-xl font-semibold mb-6 text-center text-gray-300">
//           Frontend
//         </h3>

//         <div className="flex flex-wrap justify-center gap-4">
//           {frontend.map((skill, index) => (
//             <button
//               key={index}
//               onClick={() => setSelectedSkill(skill)}
//               className="px-6 py-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition"
//             >
//               {skill.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Backend Section */}
//       <div className="max-w-5xl mx-auto mb-12">
//         <h3 className="text-xl font-semibold mb-6 text-center text-gray-300">
//           Backend
//         </h3>

//         <div className="flex flex-wrap justify-center gap-4">
//           {backend.map((skill, index) => (
//             <button
//               key={index}
//               onClick={() => setSelectedSkill(skill)}
//               className="px-6 py-2 bg-gray-800 rounded-lg hover:bg-green-600 transition"
//             >
//               {skill.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Notes Display */}
//       {selectedSkill && (
//         <div className="max-w-3xl mx-auto bg-gray-800 p-6 rounded-lg shadow-lg">

//           <h3 className="text-xl font-bold mb-4 text-blue-400">
//             {selectedSkill.name} Notes
//           </h3>

//           <p className="text-gray-300 mb-6">
//             {selectedSkill.notes}
//           </p>

//           <a
//             href={`/${selectedSkill.file}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
//           >
//             Open Full PDF
//           </a>

//         </div>
//       )}

//     </section>
//   )
// }

import { useState } from "react"

export default function Skills() {

  const [selectedSkill, setSelectedSkill] = useState(null)

  const frontend = [
    { name: "HTML", file: "html.pdf", notes: "HTML structures web pages using semantic tags, forms and tables." },
    { name: "CSS", file: "css.pdf", notes: "CSS styles web pages using Flexbox, Grid and responsive design." },
    { name: "JavaScript", file: "javascript.pdf", notes: "JavaScript adds interactivity using DOM, events, async/await." },
    { name: "React", file: "react.pdf", notes: "React builds UI using components, hooks and state management." },
    { name: "Tailwind CSS", file: "tailwind.pdf", notes: "Tailwind is utility-first CSS framework for fast UI design." }
  ]

  const backend = [
    { name: "Node.js", file: "node.pdf", notes: "Node.js runs JavaScript on server using event-driven architecture." },
    { name: "Express.js", file: "express.pdf", notes: "Express is minimal framework for building REST APIs." },
    { name: "REST API", file: "restapi.pdf", notes: "REST APIs use HTTP methods like GET, POST, PUT, DELETE." },
    { name: "MVC Architecture", file: "mvc.pdf", notes: "MVC separates app into Model, View and Controller layers." },
    { name: "MongoDB", file: "mongodb.pdf", notes: "MongoDB is NoSQL database storing JSON-like documents." },
    { name: "JWT Authentication", file: "jwt.pdf", notes: "JWT is used for secure authentication and protected routes." },
    { name: "Middleware", file: "middleware.pdf", notes: "Middleware functions process requests before sending response." }
  ]

  const dsa = [
    { name: "Arrays", notes: "Solved array problems including sorting, searching and two-pointer techniques." },
    { name: "Strings", notes: "Worked on string manipulation and pattern problems." },
    { name: "Linked List", notes: "Basic operations like insertion, deletion and traversal." },
    { name: "Stack", notes: "Implemented stack using arrays and solved bracket validation problems." },
    { name: "Queue", notes: "Basic queue implementation and FIFO logic problems." },
    { name: "Recursion", notes: "Solved recursive problems and understood base/recursive cases." },
    { name: "Sorting", notes: "Understood Bubble, Selection and basic sorting techniques." },
    { name: "Time Complexity", notes: "Basic understanding of Big-O notation." }
  ]

  return (
    <section id="skills" className="pt-32 pb-20 px-6 bg-gray-900 text-white">

      <h2 className="text-3xl font-bold mb-12 text-center text-blue-500">
        Skills
      </h2>

      {/* FRONTEND */}
      <div className="max-w-5xl mx-auto mb-12">
        <h3 className="text-xl font-semibold mb-6 text-center text-blue-500">
          Frontend
        </h3>

        <div className="flex flex-wrap justify-center gap-4">
          {frontend.map((skill, index) => (
            <button
              key={index}
              onClick={() => setSelectedSkill(skill)}
              className="px-6 py-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition"
            >
              {skill.name}
            </button>
          ))}
        </div>
      </div>

      {/* BACKEND */}
      <div className="max-w-5xl mx-auto mb-12">
        <h3 className="text-xl font-semibold mb-6 text-center text-green-500">
          Backend
        </h3>

        <div className="flex flex-wrap justify-center gap-4">
          {backend.map((skill, index) => (
            <button
              key={index}
              onClick={() => setSelectedSkill(skill)}
              className="px-6 py-2 bg-gray-800 rounded-lg hover:bg-green-600 transition"
            >
              {skill.name}
            </button>
          ))}
        </div>
      </div>

      {/* DSA SECTION */}
      <div className="max-w-5xl mx-auto mb-12">
        <h3 className="text-xl font-semibold mb-6 text-center text-purple-400">
          Data Structures & Algorithms
        </h3>

        <div className="flex flex-wrap justify-center gap-4">
          {dsa.map((skill, index) => (
            <button
              key={index}
              onClick={() => setSelectedSkill(skill)}
              className="px-6 py-2 bg-gray-800 rounded-lg hover:bg-purple-600 transition"
            >
              {skill.name}
            </button>
          ))}
        </div>
      </div>

      {/* NOTES DISPLAY */}
      {selectedSkill && (
        <div className="max-w-3xl mx-auto bg-gray-800 p-6 rounded-lg shadow-lg">

          <h3 className="text-xl font-bold mb-4 text-blue-400">
            {selectedSkill.name} Details
          </h3>

          <p className="text-gray-300 mb-6">
            {selectedSkill.notes}
          </p>

          {selectedSkill.file && (
            <a
              href={`/${selectedSkill.file}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
            >
              Open Full PDF
            </a>
          )}

        </div>
      )}

    </section>
  )
}
