import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Service {
  id: string;
  category: string;
  name: string;
  description: string;
  duration: string;
  price: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  specialty: string;
  instagram: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}

export interface SalonInfo {
  tagline: string;
  story: string;
  philosophy: string;
  address: string;
  phone: string;
  email: string;
  hours: { day: string; time: string }[];
}

interface StoreState {
  isAdminLoggedIn: boolean;
  adminLogin: (password: string) => boolean;
  adminLogout: () => void;

  salonInfo: SalonInfo;
  updateSalonInfo: (info: Partial<SalonInfo>) => void;

  services: Service[];
  addService: (service: Service) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  deleteService: (id: string) => void;

  team: TeamMember[];
  addTeamMember: (member: TeamMember) => void;
  updateTeamMember: (id: string, member: Partial<TeamMember>) => void;
  deleteTeamMember: (id: string) => void;

  gallery: GalleryItem[];
  addGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;

  testimonials: Testimonial[];
  addTestimonial: (t: Testimonial) => void;
  updateTestimonial: (id: string, t: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;
}

const ADMIN_PASSWORD = 'uzuri2024';

export const useStore = create<StoreState>()(
  persist(
    (set, _get) => ({
      isAdminLoggedIn: false,

      adminLogin: (password: string) => {
        if (password === ADMIN_PASSWORD) {
          set({ isAdminLoggedIn: true });
          return true;
        }
        return false;
      },

      adminLogout: () => set({ isAdminLoggedIn: false }),

      salonInfo: {
        tagline: 'Where Beauty Meets Artistry',
        story: 'Founded in 2018, Uzuri — meaning "beauty" and "goodness" in Swahili — was born from a vision to create a sanctuary where every client leaves transformed, confident, and celebrated. Our atelier blends traditional techniques with contemporary artistry.',
        philosophy: 'We believe hair is an extension of identity. Every strand tells a story. Our philosophy is built on three pillars: precision craftsmanship, deep care, and celebrating the natural beauty of every texture and type.',
        address: '42 Golden Lane, Nairobi, Kenya',
        phone: '+254 700 123 456',
        email: 'hello@uzurisalon.com',
        hours: [
          { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM' },
          { day: 'Saturday', time: '8:00 AM – 6:00 PM' },
          { day: 'Sunday', time: '10:00 AM – 4:00 PM' },
        ],
      },

      updateSalonInfo: (info) =>
        set((state) => ({ salonInfo: { ...state.salonInfo, ...info } })),

      services: [
        {
          id: '1', category: 'Cut & Style',
          name: 'Signature Cut & Blowout',
          description: 'A bespoke haircut tailored to your face shape and lifestyle, finished with a luxurious blowout.',
          duration: '90 min', price: 'From KES 3,500',
        },
        {
          id: '2', category: 'Cut & Style',
          name: 'Natural Hair Shaping',
          description: 'Expert sculpting of natural curls, coils, and afros with moisturizing treatment.',
          duration: '60 min', price: 'From KES 2,500',
        },
        {
          id: '3', category: 'Color',
          name: 'Full Color',
          description: 'Complete color transformation using premium, hair-safe pigments for vibrant, long-lasting results.',
          duration: '2–3 hrs', price: 'From KES 8,000',
        },
        {
          id: '4', category: 'Color',
          name: 'Balayage & Highlights',
          description: 'Hand-painted highlights for a sun-kissed, natural gradient effect.',
          duration: '2.5–3 hrs', price: 'From KES 10,000',
        },
        {
          id: '5', category: 'Treatments',
          name: 'Deep Moisture Ritual',
          description: 'Intensive hydration treatment with organic butters and oils, restoring elasticity and shine.',
          duration: '45 min', price: 'From KES 2,000',
        },
        {
          id: '6', category: 'Treatments',
          name: 'Keratin Smoothing',
          description: 'Professional keratin treatment that eliminates frizz and adds glossy smoothness for weeks.',
          duration: '2–3 hrs', price: 'From KES 12,000',
        },
        {
          id: '7', category: 'Extensions',
          name: 'Braids & Weaves',
          description: 'Protective styling with premium extensions, meticulously applied for longevity and comfort.',
          duration: '3–6 hrs', price: 'From KES 5,000',
        },
        {
          id: '8', category: 'Bridal',
          name: 'Bridal Hair Package',
          description: 'Full-day styling for the bride and bridal party — trial, day-of styling, and touch-ups included.',
          duration: 'Full Day', price: 'From KES 25,000',
        },
      ],

      addService: (service) =>
        set((state) => ({ services: [...state.services, service] })),

      updateService: (id, service) =>
        set((state) => ({
          services: state.services.map((s) => s.id === id ? { ...s, ...service } : s),
        })),

      deleteService: (id) =>
        set((state) => ({ services: state.services.filter((s) => s.id !== id) })),

      team: [
        {
          id: '1',
          name: 'Amara Osei',
          title: 'Founder & Creative Director',
          bio: 'With 15 years of experience across Nairobi, London, and Paris, Amara brings a global perspective to every client.',
          specialty: 'Natural Hair, Color Artistry',
          instagram: '@amaraosei_hair',
          image: 'https://images.pexels.com/photos/8834020/pexels-photo-8834020.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
        },
        {
          id: '2',
          name: 'Zara Mwangi',
          title: 'Senior Stylist',
          bio: 'Zara specializes in transformative color work and has a loyal clientele who trust her creative vision implicitly.',
          specialty: 'Balayage, Bridal Styling',
          instagram: '@zaramwangi',
          image: 'https://images.pexels.com/photos/3993305/pexels-photo-3993305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
        },
        {
          id: '3',
          name: 'Nia Kamau',
          title: 'Texture Specialist',
          bio: 'Nia is passionate about celebrating natural hair in all its forms, from 4C coils to loose waves.',
          specialty: 'Natural Hair, Protective Styles',
          instagram: '@niakamau_naturals',
          image: 'https://images.pexels.com/photos/26759527/pexels-photo-26759527.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
        },
      ],

      addTeamMember: (member) =>
        set((state) => ({ team: [...state.team, member] })),

      updateTeamMember: (id, member) =>
        set((state) => ({
          team: state.team.map((m) => m.id === id ? { ...m, ...member } : m),
        })),

      deleteTeamMember: (id) =>
        set((state) => ({ team: state.team.filter((m) => m.id !== id) })),

      gallery: [
        { id: '1', src: 'https://images.pexels.com/photos/8342801/pexels-photo-8342801.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=500', alt: 'Natural afro styling', category: 'Natural Hair' },
        { id: '2', src: 'https://images.pexels.com/photos/28383173/pexels-photo-28383173.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=500', alt: 'Braiding artistry', category: 'Protective Styles' },
        { id: '3', src: 'https://images.pexels.com/photos/6894346/pexels-photo-6894346.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=500', alt: 'Hair styling session', category: 'Cut & Style' },
        { id: '4', src: 'https://images.pexels.com/photos/29057420/pexels-photo-29057420.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=500', alt: 'Editorial look', category: 'Color' },
        { id: '5', src: 'https://images.pexels.com/photos/30270928/pexels-photo-30270928.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=500', alt: 'Glamour styling', category: 'Bridal' },
        { id: '6', src: 'https://images.pexels.com/photos/7128576/pexels-photo-7128576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=500', alt: 'Cozy salon session', category: 'Treatments' },
      ],

      addGalleryItem: (item) =>
        set((state) => ({ gallery: [...state.gallery, item] })),

      deleteGalleryItem: (id) =>
        set((state) => ({ gallery: state.gallery.filter((g) => g.id !== id) })),

      testimonials: [
        { id: '1', name: 'Fatima Abubakar', text: 'Uzuri completely transformed my relationship with my natural hair. Amara understood exactly what I wanted and delivered beyond my expectations. The salon feels like a sanctuary.', rating: 5, date: 'March 2024' },
        { id: '2', name: 'Priya Sharma', text: 'The balayage Zara created for me has received more compliments than anything I\'ve ever had done. The attention to detail and the luxury of the experience is unmatched.', rating: 5, date: 'February 2024' },
        { id: '3', name: 'Anika Wanjiru', text: 'I cried happy tears on my wedding day. Nia styled my hair perfectly and made sure I and my bridesmaids looked absolutely stunning. Worth every shilling.', rating: 5, date: 'January 2024' },
        { id: '4', name: 'Chisom Eze', text: 'Finally, a salon that truly knows how to work with 4C hair. The deep moisture treatment left my curls defined and bouncy for weeks. I will never go anywhere else.', rating: 5, date: 'April 2024' },
      ],

      addTestimonial: (t) =>
        set((state) => ({ testimonials: [...state.testimonials, t] })),

      updateTestimonial: (id, t) =>
        set((state) => ({
          testimonials: state.testimonials.map((m) => m.id === id ? { ...m, ...t } : m),
        })),

      deleteTestimonial: (id) =>
        set((state) => ({ testimonials: state.testimonials.filter((m) => m.id !== id) })),
    }),
    {
      name: 'uzuri-salon-store',
    }
  )
);
