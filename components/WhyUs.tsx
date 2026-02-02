import React from 'react';
import { STATS } from '../constants';
import { ShieldCheck, Clock, Award, TrendingUp } from 'lucide-react';

const WhyUs: React.FC = () => {
  const reasons = [
    {
      icon: ShieldCheck,
      title: 'Standar Keselamatan Tinggi',
      desc: 'Kami menerapkan protokol K3 yang ketat dalam setiap proyek untuk memastikan keselamatan kerja.'
    },
    {
      icon: Clock,
      title: 'Tepat Waktu',
      desc: 'Komitmen kami terhadap jadwal proyek sangat disiplin demi kepuasan operasional klien.'
    },
    {
      icon: Award,
      title: 'Material Berkualitas',
      desc: 'Hanya menggunakan bahan baku bersertifikat dan teruji untuk hasil yang tahan lama.'
    },
    {
      icon: TrendingUp,
      title: 'Harga Kompetitif',
      desc: 'Penawaran harga terbaik dengan rincian yang transparan tanpa mengurangi kualitas.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-b border-gray-100 pb-12">
          {STATS.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold font-heading text-mjm-orange mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <div key={idx} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow bg-mjm-light">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-mjm-dark">
                <reason.icon size={32} />
              </div>
              <h3 className="text-xl font-bold font-heading text-mjm-dark mb-3">{reason.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;