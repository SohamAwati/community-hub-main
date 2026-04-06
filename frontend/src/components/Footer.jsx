import { Leaf } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300" data-testid="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Community Risk Hub</h3>
            <p className="text-sm text-gray-400">
              Empowering communities through disaster memory and risk awareness.
              Building resilience through shared experiences.
            </p>
          </div>

          {/* SDG Alignment */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-500" />
              SDG Alignment
            </h3>
            <ul className="text-sm space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">•</span>
                <span>SDG 11: Sustainable Cities & Communities</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">•</span>
                <span>SDG 13: Climate Action</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">•</span>
                <span>SDG 3: Good Health & Well-being</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  About Project
                </a>
              </li>
              <li>
                <a href="/dashboard" className="hover:text-white transition-colors">
                  Analytics Dashboard
                </a>
              </li>
              <li>
                <a href="/submit-disaster" className="hover:text-white transition-colors">
                  Share Your Experience
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p className="text-gray-400">
            Made for Community Safety
          </p>
          <p className="text-gray-500 mt-2">
            © {currentYear} Community Risk Hub. A CEP Initiative.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;