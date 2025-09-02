const Contact = () => {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Contact Us</h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        us.
      </p>

      <form className="max-w-xl mx-auto bg-white shadow-md p-6 rounded-xl space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-lg px-4 py-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-lg px-4 py-2"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border rounded-lg px-4 py-2 h-32"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;