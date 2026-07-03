export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-8 bg-gray-100"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Contact Us
        </h2>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-4 rounded-lg"
          />

          <textarea
            placeholder="Your Message"
            rows={6}
            className="w-full border p-4 rounded-lg"
          />

          <button
            className="bg-cyan-500 text-white px-8 py-3 rounded-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}