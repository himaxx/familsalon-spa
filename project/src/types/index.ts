export interface Service {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  category: 'massage' | 'facial' | 'hair' | 'body';
  image: string;
  whatsappLink: string;
}

export interface Package {
  id: string;
  title: string;
  inclusions: string[];
  duration: string;
  price: string;
  originalPrice?: string;
  highlight?: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  quote: string;
  avatar?: string;
  role?: string; // e.g., "Local Guide"
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  mapLink: string;
  hours: string;
  rating: number;
}
