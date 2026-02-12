export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-gray-900 text-center">
      <h2 className="text-3xl font-bold mb-6 text-blue-500">Contact Me</h2>

 <a 
  href="https://mail.google.com/mail/?view=cm&to=vk742154@gmail.com" 
  target="_blank"
  className="text-blue-400 hover:underline"
>
       📧 Email:vk742154@gmail.com
</a>

      <p className="mt-3 text-lg">
        📱 Phone: 
        <a href="tel:9905520214" className="text-blue-400 hover:underline ml-1">
         +91 9905520214
        </a>
      </p>

      <p className="mt-3 text-lg">
        🔗 LinkedIn:
        <a 
          href="https://www.linkedin.com/in/vicky-kumar-0ab31924a" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline ml-1"
        >
          View Profile
        </a>
      </p>
    </section>
  )
}
