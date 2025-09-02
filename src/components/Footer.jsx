const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        

        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Titan</h2>
          <p className="text-gray-400">
            :D
          </p>
        </div>

        {/* Secciones */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-purple-400">Home</a></li>
            <li><a href="/services" className="hover:text-purple-400">Services</a></li>
            <li><a href="/features" className="hover:text-purple-400">Features</a></li>
            <li><a href="/projects" className="hover:text-purple-400">Projects</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
          <ul className="space-y-2">
            <li><a href="/team" className="hover:text-purple-400">Team</a></li>
            <li><a href="/testimonials" className="hover:text-purple-400">Testimonials</a></li>
            <li><a href="/blog" className="hover:text-purple-400">Blog</a></li>
            <li><a href="/contact" className="hover:text-purple-400">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-purple-400">🌐</a>
            <a href="#" className="hover:text-purple-400">🐦</a>
            <a href="#" className="hover:text-purple-400">📘</a>
            <a href="#" className="hover:text-purple-400">📸</a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Titan. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;