// export default function About() {
//   return (
//     <section
//       id="about"
//       className="pt-32 pb-20 px-6 max-w-5xl mx-auto"
//     >
//       <h2 className="text-3xl font-bold mb-6 text-blue-500">
//         About Me
//       </h2>

//       <p className="text-gray-400">
//         I am a Computer Science Engineering student at RRIT Bangalore.
//         I build responsive and user-friendly web applications using React,
//         JavaScript, Node.js, Express and MongoDB.
//       </p>
//     </section>
//   )
// }



export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-blue-500">About Me</h2>

      <p className="text-gray-300 leading-relaxed mb-6">
        I am a Computer Science Engineering student at RRIT Bangalore,
        passionate about building modern full-stack web applications.
        I specialize in React.js and Tailwind CSS for creating responsive
        and interactive user interfaces.
      </p>

      <p className="text-gray-400 leading-relaxed mb-10">
        On the backend, I build secure and scalable REST APIs using
        Node.js and Express.js. I follow MVC architecture, implement
        JWT authentication, use middleware for request handling,
        and manage data efficiently with MongoDB.
      </p>

      {/* Skill Cards */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Frontend Card */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">
            Frontend Development
          </h3>
          <ul className="text-gray-400 space-y-2">
            <li>✔ React.js (Hooks, Components, Routing)</li>
            <li>✔ JavaScript (ES6+, Async/Await)</li>
            <li>✔ Tailwind CSS (Responsive UI)</li>
            <li>✔ Clean & Reusable UI Components</li>
          </ul>
        </div>

        {/* Backend Card */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-green-400 mb-4">
            Backend Development
          </h3>
          <ul className="text-gray-400 space-y-2">
            <li>✔ Node.js & Express.js</li>
            <li>✔ REST API Development</li>
            <li>✔ MVC Architecture</li>
            <li>✔ JWT Authentication</li>
            <li>✔ MongoDB (CRUD Operations)</li>
            <li>✔ Middleware Implementation</li>
          </ul>
        </div>

      </div>
    </section>
  )
}
