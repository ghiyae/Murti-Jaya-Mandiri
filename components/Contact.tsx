import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <h4 className="text-mjm-orange font-bold uppercase tracking-wider mb-2">Hubungi Kami</h4>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-mjm-dark mb-6">Mulai Proyek Anda Bersama Kami</h2>
            <p className="text-gray-600 mb-8">
              Konsultasikan kebutuhan fabrikasi, reparasi, atau konstruksi Anda secara gratis. Tim kami siap memberikan penawaran terbaik.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-mjm-light p-3 rounded-full text-mjm-orange">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-mjm-dark">Telepon / WhatsApp</h5>
                  <p className="text-gray-600">{CONTACT_INFO.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-mjm-light p-3 rounded-full text-mjm-orange">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-mjm-dark">Email</h5>
                  <p className="text-gray-600">{CONTACT_INFO.email}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-mjm-light p-3 rounded-full text-mjm-orange">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-mjm-dark">Alamat Kantor</h5>
                  <p className="text-gray-600 max-w-xs">{CONTACT_INFO.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-mjm-light p-8 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-6 text-mjm-dark">Kirim Pesan</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Nama Lengkap" 
                  className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-mjm-orange focus:ring-1 focus:ring-mjm-orange outline-none"
                />
                 <input 
                  type="text" 
                  placeholder="Perusahaan" 
                  className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-mjm-orange focus:ring-1 focus:ring-mjm-orange outline-none"
                />
              </div>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-mjm-orange focus:ring-1 focus:ring-mjm-orange outline-none"
              />
              <select className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-mjm-orange focus:ring-1 focus:ring-mjm-orange outline-none text-gray-600">
                <option>Pilih Layanan</option>
                <option>Fabrikasi Logam</option>
                <option>Reparasi Mesin</option>
                <option>Konstruksi Sipil</option>
                <option>Lainnya</option>
              </select>
              <textarea 
                rows={4} 
                placeholder="Deskripsikan kebutuhan proyek Anda..." 
                className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-mjm-orange focus:ring-1 focus:ring-mjm-orange outline-none resize-none"
              ></textarea>
              <button className="w-full bg-mjm-orange hover:bg-mjm-yellow text-mjm-dark font-bold py-3 px-6 rounded-sm transition-colors flex items-center justify-center gap-2">
                <Send size={18} />
                Kirim Pesan
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;