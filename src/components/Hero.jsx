export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-blue-500">Vicky Kumar</span>
      </h1>

      <p className="text-lg text-gray-400 max-w-xl">
        Frontend Developer skilled in React.js & Tailwind CSS. Passionate about building modern web applications.
      </p>

      <a
        href="/Vicky_Kumar_Resume.pdf"
        download
        className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg inline-block"
      >
        Download Resume
      </a>
    </section>
  )
}
