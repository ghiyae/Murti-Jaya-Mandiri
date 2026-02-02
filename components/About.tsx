import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY_NAME } from '../constants';

const About: React.FC = () => {
  const values = ['Kualitas Terbaik', 'Standar Keselamatan', 'Profesionalisme', 'Kepuasan Klien'];

  return (
    <section id="about" className="py-20 bg-mjm-light">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Factory Worker" 
                className="rounded-lg shadow-xl w-full h-64 object-cover mt-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1503708928676-1cb796a0891e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Construction Site" 
                className="rounded-lg shadow-xl w-full h-64 object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute bottom-[-20px] left-[-20px] bg-mjm-blue text-white p-6 rounded-lg shadow-lg border-b-4 border-mjm-orange hidden md:block">
              <span className="block text-4xl font-bold font-heading text-mjm-orange">10+</span>
              <span className="text-sm uppercase tracking-wider">Tahun Pengalaman</span>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h4 className="text-mjm-orange font-bold uppercase tracking-wider mb-2">Tentang Kami</h4>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-mjm-dark mb-6">
              Membangun Masa Depan Industri dengan Presisi
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {COMPANY_NAME} adalah perusahaan yang bergerak di bidang fabrikasi logam, reparasi mekanikal, dan konstruksi sipil. Kami berdedikasi untuk memberikan solusi teknik yang handal dan berkualitas tinggi bagi mitra industri, kontraktor, dan pemerintah.
            </p>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-mjm-orange">
                <h3 className="font-bold text-mjm-dark text-xl mb-2">Visi</h3>
                <p className="text-gray-600 text-sm">Menjadi mitra terpercaya dalam layanan industri dan konstruksi di Indonesia yang mengutamakan kualitas dan inovasi.</p>
              </div>
              
              <div>
                <h3 className="font-bold text-mjm-dark text-xl mb-3">Nilai Perusahaan</h3>
                <div className="grid grid-cols-2 gap-3">
                  {values.map((value, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="text-mjm-orange" size={20} />
                      <span className="text-gray-700 font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;