import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Industrial Welding" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-mjm-dark/80 bg-gradient-to-r from-mjm-dark via-mjm-dark/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-mjm-orange/20 border border-mjm-orange/50 px-4 py-1 rounded-full mb-6">
              <span className="text-mjm-orange font-semibold text-sm tracking-wider uppercase">Profesional • Tepat Waktu • Berkualitas</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Solusi <span className="text-mjm-orange">Fabrikasi</span>, Reparasi & <span className="text-white">Pekerjaan Sipil</span> Terpercaya
            </h1>
            
            <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed max-w-2xl">
              Mitra industri terbaik Anda untuk konstruksi baja, perbaikan mesin, dan infrastruktur sipil dengan standar keselamatan dan kualitas tertinggi.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="bg-mjm-orange text-mjm-dark hover:bg-mjm-yellow font-bold py-4 px-8 rounded-sm transition-all transform hover:translate-y-[-2px] flex items-center justify-center gap-2 group"
              >
                Hubungi Kami
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services" 
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-mjm-dark font-bold py-4 px-8 rounded-sm transition-all flex items-center justify-center"
              >
                Lihat Layanan
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2 uppercase tracking-widest">Scroll</span>
          <ChevronDown size={24} />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;