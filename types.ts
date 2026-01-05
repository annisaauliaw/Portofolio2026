
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}
