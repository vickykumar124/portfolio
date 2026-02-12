export default function Projects() {
  return (
    <section
      id="projects"
      className="pt-32 pb-20 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-3xl font-bold mb-10 text-blue-500 text-center">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">
            StackOverflow Clone
          </h3>
        <p className="text-gray-400 mb-4">
  Frontend-only Q&A platform built with  Javascript & React.js, featuring dynamic UI and responsive design.
</p>

        </div>

        <div className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">
            Weather App
          </h3>
          <p className="text-gray-400 mb-4">
            Live weather app using external API.
          </p>
        </div>

      </div>
    </section>
  )
}
