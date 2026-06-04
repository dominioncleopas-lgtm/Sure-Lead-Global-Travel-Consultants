import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <span className="font-poppins font-bold text-xl text-white">SURE LEAD GLOBAL</span>
          <p className="text-sm text-slate-400 max-w-xs">
            Your trusted partner for international education, scholarships, and visa guidance.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-secondary transition-colors">Our Services</Link></li>
            <li><Link href="/opportunities" className="hover:text-secondary transition-colors">Opportunities Portal</Link></li>
            <li><Link href="/success-stories" className="hover:text-secondary transition-colors">Success Stories</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/privacy" className="hover:text-secondary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-secondary transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Email: info@sureleadglobal.com</li>
            <li>Phone: +1 (234) 567-890</li>
            <li>Address: 123 Education Blvd, Suite 400</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 text-center">
        © {new Date().getFullYear()} Sure Lead Global. All rights reserved.
      </div>
    </footer>
  );
}
