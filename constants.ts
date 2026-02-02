import { Wrench, Hammer, HardHat, Factory, Settings, Construction } from 'lucide-react';
import { NavItem, Service, Project, Stat, Testimonial } from './types';

export const COMPANY_NAME = "CV Murti Jaya Mandiri";
export const CONTACT_INFO = {
  phone: "+62 812-3456-7890",
  email: "info@murtijayamandiri.com",
  address: "Jl. Industri Raya No. 45, Kawasan Industri, Surabaya, Jawa Timur",
  whatsapp: "6281234567890" // For API link
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Proyek', href: '#portfolio' },
  { label: 'Kontak', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'fabrikasi',
    title: 'Fabrikasi Logam',
    description: 'Layanan manufaktur logam presisi untuk kebutuhan industri Anda, mulai dari struktur baja hingga komponen mesin.',
    icon: Factory,
    features: ['Struktur Baja (Steel Structure)', 'Welding & Machining', 'Tangki Industri', 'Piping Systems']
  },
  {
    id: 'reparasi',
    title: 'Reparasi Mekanikal',
    description: 'Solusi perbaikan dan pemeliharaan mesin industri untuk memastikan operasional pabrik tetap berjalan lancar.',
    icon: Wrench,
    features: ['Overhaul Mesin', 'Perbaikan Hydraulics', 'Maintenance Rutin', 'Penggantian Sparepart']
  },
  {
    id: 'sipil',
    title: 'Konstruksi Sipil',
    description: 'Kontraktor sipil terpercaya untuk pembangunan fasilitas pabrik, gudang, dan infrastruktur pendukung.',
    icon: HardHat,
    features: ['Pembangunan Pabrik', 'Renovasi Gedung', 'Pengecoran Lantai', 'Infrastruktur Jalan']
  }
];

export const STATS: Stat[] = [
  { label: 'Tahun Pengalaman', value: '10', suffix: '+' },
  { label: 'Proyek Selesai', value: '150', suffix: '+' },
  { label: 'Klien Puas', value: '50', suffix: '+' },
  { label: 'Tim Ahli', value: '25', suffix: '+' },
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Konstruksi Warehouse Logistik',
    category: 'Sipil',
    description: 'Pembangunan gudang penyimpanan seluas 2000m2 dengan struktur baja WF.',
    image: 'https://picsum.photos/id/1076/600/400'
  },
  {
    id: 'p2',
    title: 'Overhaul Mesin Conveyor',
    category: 'Reparasi',
    description: 'Perbaikan total sistem conveyor belt pada pabrik semen.',
    image: 'https://picsum.photos/id/1059/600/400'
  },
  {
    id: 'p3',
    title: 'Tangki Penyimpanan CPO',
    category: 'Fabrikasi',
    description: 'Fabrikasi dan instalasi tangki stainless steel kapasitas 50.000 liter.',
    image: 'https://picsum.photos/id/1069/600/400'
  },
  {
    id: 'p4',
    title: 'Pipanisasi Jalur Uap',
    category: 'Fabrikasi',
    description: 'Instalasi pipa steam tekanan tinggi untuk area produksi farmasi.',
    image: 'https://picsum.photos/id/1063/600/400'
  },
  {
    id: 'p5',
    title: 'Renovasi Kantor Admin',
    category: 'Sipil',
    description: 'Renovasi interior dan eksterior gedung kantor utama.',
    image: 'https://picsum.photos/id/1075/600/400'
  },
  {
    id: 'p6',
    title: 'Maintenance Turbin',
    category: 'Reparasi',
    description: 'Perawatan berkala turbin pembangkit listrik mini hydro.',
    image: 'https://picsum.photos/id/1090/600/400'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Budi Santoso',
    company: 'PT. Industri Maju',
    text: 'Pengerjaan sangat rapi dan tepat waktu. Tim MJM sangat profesional dalam menangani fabrikasi mesin custom kami.'
  },
  {
    id: 't2',
    name: 'Hendrawan',
    company: 'CV. Bangun Karya',
    text: 'Partner terbaik untuk pekerjaan sipil. Kualitas material yang digunakan selalu sesuai dengan spesifikasi yang diminta.'
  }
];