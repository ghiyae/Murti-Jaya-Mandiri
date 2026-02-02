import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-mjm-dark text-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h4 className="text-mjm-orange font-bold uppercase tracking-wider mb-2">Layanan Kami</h4>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Solusi Terintegrasi untuk Kebutuhan Industri</h2>
          <p className="text-gray-400">Kami menyediakan layanan komprehensif mulai dari fabrikasi hingga pemeliharaan dengan standar industri terkini.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-mjm-blue p-8 rounded-lg group hover:bg-white hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-mjm-dark rounded-lg flex items-center justify-center mb-6 group-hover:bg-mjm-orange transition-colors">
                <service.icon className="text-mjm-orange group-hover:text-white transition-colors" size={32} />
              </div>
              
              <h3 className="text-2xl font-bold font-heading mb-4 group-hover:text-mjm-dark transition-colors">{service.title}</h3>
              <p className="text-gray-400 mb-6 group-hover:text-gray-600 transition-colors">{service.description}</p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-300 group-hover:text-gray-700">
                    <span className="w-1.5 h-1.5 bg-mjm-orange rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <a href="#contact" className="inline-flex items-center text-mjm-orange font-bold uppercase tracking-wider text-sm hover:gap-2 transition-all">
                Konsultasi Gratis <ArrowRight size={16} className="ml-2" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;