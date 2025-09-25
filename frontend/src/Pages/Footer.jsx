
const Footer = () => {

  return (
    <>
      {/* Footer */}
      <footer className="bg-[#4C290C] text-[#F1E8E1] py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Kolam Studio</h3>
            <p>Reimagining tradition with AI, mathematics, and creativity.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Features</h3>
            <ul className="space-y-2">
              <li>AI Kolam Generator</li>
              <li>Mathematical Analysis</li>
              <li>Marketplace</li>
              <li>Artisan Community</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>Innovation</li>
              <li>Marketplace</li>
              <li>Community</li>
              <li>About</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>Email: info@kolamstudio.com</li>
              <li>Phone: +91 98765 43210</li>
              <li>Global Community</li>
            </ul>
          </div>
        </div>
        <p className="text-center border-t border-white/10 pt-4">&copy; 2025 Kolam Studio. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Footer;
