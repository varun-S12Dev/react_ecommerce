import { Logo } from './Logo';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-50 to-gray-100 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Logo size="sm" />
            <p className="mt-4 text-sm text-gray-600">
              Express your creativity through fashion. Unique, colorful, and premium clothing for everyone.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#7C3AED] hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#EC4899] hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#F97316] hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="/collections?gender=men" className="hover:text-[#7C3AED] transition-colors">Men</a></li>
              <li><a href="/collections?gender=women" className="hover:text-[#7C3AED] transition-colors">Women</a></li>
              <li><a href="/collections?gender=kids" className="hover:text-[#7C3AED] transition-colors">Kids</a></li>
              <li><a href="/collections" className="hover:text-[#7C3AED] transition-colors">All Collections</a></li>
              <li><a href="/?section=trending" className="hover:text-[#7C3AED] transition-colors">Trending</a></li>
              <li><a href="/?section=new" className="hover:text-[#7C3AED] transition-colors">New Arrivals</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Customer Care</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-[#7C3AED] transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Size Guide</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-[#7C3AED] flex-shrink-0 mt-0.5" />
                <span>support@doodlearts.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-[#EC4899] flex-shrink-0 mt-0.5" />
                <span>+91 1800-123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                <span>123 Fashion Street, Mumbai, India 400001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <p>&copy; 2026 Doodle Arts. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#7C3AED] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#7C3AED] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#7C3AED] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
