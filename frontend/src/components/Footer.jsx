import React from "react";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-church-navy text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Grace Church</h3>
            <p className="text-gray-300 text-sm">
              A place where faith grows, hope flourishes, and love transforms
              lives.
            </p>
            <div className="flex space-x-3 mt-4">
              <a
                href="#"
                className="p-2 bg-white/10 rounded-lg hover:bg-church-gold transition"
              >
                📘
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-lg hover:bg-church-gold transition"
              >
                🐦
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-lg hover:bg-church-gold transition"
              >
                ▶️
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-lg hover:bg-church-gold transition"
              >
                📷
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/"
                  className="text-gray-300 hover:text-church-gold transition"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/events"
                  className="text-gray-300 hover:text-church-gold transition"
                >
                  Events
                </a>
              </li>
              <li>
                <a
                  href="/sermons"
                  className="text-gray-300 hover:text-church-gold transition"
                >
                  Sermons
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="text-gray-300 hover:text-church-gold transition"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-300 hover:text-church-gold transition"
                >
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2 text-gray-300">
                <MapPin className="w-4 h-4 text-church-gold" />
                <span>123 Church Street, City</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Phone className="w-4 h-4 text-church-gold" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Mail className="w-4 h-4 text-church-gold" />
                <span>info@gracechurch.com</span>
              </li>
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="text-xl font-bold mb-4">Service Times</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <span className="text-church-gold">Sunday:</span> 9:00 AM &
                11:00 AM
              </li>
              <li>
                <span className="text-church-gold">Wednesday:</span> 7:00 PM
                Bible Study
              </li>
              <li>
                <span className="text-church-gold">Friday:</span> 7:00 PM Prayer
                Meeting
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            © {currentYear} Grace Church. Made with{" "}
            <Heart className="inline w-4 h-4 text-red-500" /> for God's glory
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
