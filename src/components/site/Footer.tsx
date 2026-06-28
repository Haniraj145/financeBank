import { Link } from "@tanstack/react-router";
import { Phone, Globe, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 bg-brand-green-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-3 inline-block"><Logo /></div>
          <p className="text-sm text-white/80 max-w-xs">
            Building Stronger Relationships. Creating Better Futures. Trusted Today. Secure Tomorrow.
          </p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Linkedin, Instagram].map((I, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-full bg-white/10 hover:bg-secondary hover:text-foreground flex items-center justify-center transition-colors">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/85">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/accounts">Accounts</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/analytics">Analytics</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gold mb-3">Account Types</h4>
          <ul className="space-y-2 text-sm text-white/85">
            <li>Saving Account</li>
            <li>Current Account</li>
            <li>Fixed Deposit</li>
            <li>Recurring Deposit</li>
            <li>Salary Account</li>
            <li>NRI Account</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gold mb-3">Reach Us</h4>
          <ul className="space-y-2 text-sm text-white/85">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> 9136185221</li>
            <li className="flex items-center gap-2"><Globe className="h-4 w-4 text-gold" /> www.futurefinancebank.com</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> care@futurefinancebank.com</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> HQ Tower, Financial District, Mumbai 400051</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-6 py-4 text-xs text-white/70 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} Future Finance Bank. All rights reserved.</span>
          <span>Bank for a Better Tomorrow.</span>
          <span className="ml-2 text-sm text-white/85">Made by HARSH GUPTA</span>
        </div>
      </div>
    </footer>
  );
}
