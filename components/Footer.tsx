import React from 'react';
import { COMPANY_NAME, NAV_ITEMS, CONTACT_INFO } from '../constants';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-mjm-dark text-white border-t border-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-mjm-orange rounded-sm flex items-center justify-center font-bold text-mjm-dark">M</div>
              <span className="text-xl font-heading font-bold">{COMPANY_NAME}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Mitra terpercaya untuk solusi industri, fabrikasi logam, dan konstruksi sipil yang mengutamakan kualitas dan ketepatan waktu.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-mjm-blue flex items-center justify-center rounded-full hover:bg-mjm-orange hover:text-mjm-dark transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-mjm-blue flex items-center justify-center rounded-full hover:bg-mjm-orange hover:text-mjm-dark transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-mjm-blue flex items-center justify-center rounded-full hover:bg-mjm-orange hover:text-mjm-dark transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2 inline-block">Menu Cepat</h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-400 hover:text-mjm-orange transition-colors text-sm">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2 inline-block">Layanan</h3>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">Fabrikasi Struktur Baja</li>
              <li className="text-gray-400 text-sm">Reparasi Mesin Industri</li>
              <li className="text-gray-400 text-sm">Konstruksi Gudang & Pabrik</li>
              <li className="text-gray-400 text-sm">Welding & Machining</li>
              <li className="text-gray-400 text-sm">Infrastruktur Sipil</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2 inline-block">Info Kontak</h3>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm">
                <strong className="block text-white mb-1">Alamat:</strong>
                {CONTACT_INFO.address}
              </li>
              <li className="text-gray-400 text-sm">
                <strong className="block text-white mb-1">Email:</strong>
                {CONTACT_INFO.email}
              </li>
              <li className="text-gray-400 text-sm">
                <strong className="block text-white mb-1">Telepon:</strong>
                {CONTACT_INFO.phone}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#0b1120] py-6">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;