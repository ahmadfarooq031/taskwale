const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-taskwaly-blue to-taskwaly-green bg-clip-text text-transparent mb-4">
              TaskWaly
            </h3>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              Pakistan's most trusted platform for professional home and office services. 
              Connecting you with verified experts across the country.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="text-xl">📘</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="text-xl">📷</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="text-xl">🐦</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="text-xl">💼</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Electrician Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Solar Installation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">AC Setup & Repair</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">IT Support</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Plumbing Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Painting Work</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Become a Professional</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center">
                <span className="text-lg mr-2">📞</span>
                <span className="text-gray-300">+92 300 1234567</span>
              </div>
              <div className="flex items-center">
                <span className="text-lg mr-2">✉️</span>
                <span className="text-gray-300">info@taskwaly.com</span>
              </div>
              <div className="flex items-center">
                <span className="text-lg mr-2">📍</span>
                <span className="text-gray-300">Serving all major cities in Pakistan</span>
              </div>
              <div className="flex items-center">
                <span className="text-lg mr-2">💬</span>
                <span className="text-gray-300">24/7 WhatsApp Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 TaskWaly. All rights reserved. Made in Pakistan 🇵🇰
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;