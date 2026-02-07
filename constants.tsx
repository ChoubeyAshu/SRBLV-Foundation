
import { CMSData } from './types';

export const INITIAL_CMS_DATA: CMSData = {
  settings: {
    name: "Shri SRLBV FOUNDATION",
    tagline: "Serving Humanity, Building Hope",
    primaryColor: "#6B21A8", // Purple-800
    secondaryColor: "#F59E0B", // Amber-500
    // Using a placeholder that represents the uploaded image structure. 
    // The user can update this URL in the Admin Panel.
    logoUrl: "https://drive.google.com/file/d/11MfpH82QKe8AbEN7KmTu3DtLG3TpzIWO/view?usp=share_link", 
    email: "contact@shrisrlbv.org",
    phone: "+91 98765 43210",
    address: "123, Grace Villa, Social Park, New Delhi, India",
    socials: {
      facebook: "https://facebook.com/shrisrlbv",
      instagram: "https://instagram.com/shrisrlbv",
      youtube: "https://youtube.com/shrisrlbv",
      whatsapp: "https://wa.me/919876543210"
    },
    registrationDetails: {
      regNumber: "NGO-DL-2023-XXXX",
      section80G: "CIT/EXEMPT/2023/80G/XXXX",
      section12A: "CIT/EXEMPT/2023/12A/XXXX"
    }
  },
  hero: {
    title: "Empowering Lives, Restoring Dignity",
    subtitle: "We work towards a future where every individual has access to education, healthcare, and equal opportunities to thrive.",
    ctaPrimary: "Donate Now",
    ctaSecondary: "Volunteer",
    bgImage: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
  },
  stats: [
    { label: "Children Educated", value: "1500", suffix: "+" },
    { label: "Women Empowered", value: "500", suffix: "+" },
    { label: "Projects Completed", value: "25", suffix: "" },
    { label: "Communities Impacted", value: "12", suffix: "" }
  ],
  programs: [
    {
      id: "1",
      title: "Vidyadaan Education Initiative",
      description: "Providing quality education and school supplies to underprivileged children in rural sectors.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2070&auto=format&fit=crop",
      category: "Education"
    },
    {
      id: "2",
      title: "Shakti Women Empowerment",
      description: "Vocational training and micro-finance support for women to start their own small businesses.",
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?q=80&w=2070&auto=format&fit=crop",
      category: "Welfare"
    },
    {
      id: "3",
      title: "Health First Medical Camps",
      description: "Free health check-ups and medicine distribution in areas with limited medical access.",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop",
      category: "Health"
    }
  ],
  blog: [
    {
      id: "1",
      title: "Expanding Our Reach: New Centers in Rural Bihar",
      excerpt: "Last month, we inaugurated three new learning centers aimed at reaching over 300 children...",
      content: "Full content here about the new centers. We are so proud of our team and the community for making this happen.",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070&auto=format&fit=crop",
      date: "2023-11-15",
      category: "Impact",
      author: "Admin"
    },
    {
      id: "2",
      title: "How You Can Support Early Education",
      excerpt: "Education is the key to breaking the cycle of poverty. Learn how your small monthly donation helps.",
      content: "Education is the cornerstone of societal development...",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop",
      date: "2023-12-01",
      category: "Donation",
      author: "Founder"
    }
  ],
  gallery: [
    { id: "g1", url: "https://picsum.photos/seed/g1/600/400", caption: "Educational camp in Delhi", category: "Events" },
    { id: "g2", url: "https://picsum.photos/seed/g2/600/400", caption: "Women empowerment workshop", category: "Workshop" },
    { id: "g3", url: "https://picsum.photos/seed/g3/600/400", caption: "Medical check-up drive", category: "Health" },
    { id: "g4", url: "https://picsum.photos/seed/g4/600/400", caption: "Community feeding program", category: "Social" }
  ]
};
