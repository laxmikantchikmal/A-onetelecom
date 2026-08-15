export type EnquiryStatus = "new" | "in_progress" | "resolved" | "archived";

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  service?: string | null;
  message: string;
  status: EnquiryStatus;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  slug: string;
  number: string;
  title: string;
  description: string;
  content?: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  content?: string | null;
  image_url?: string | null;
  is_featured: boolean;
  is_active: boolean;
}

export interface Statistic {
  id: string;
  key: string;
  value: string;
  label: string;
  is_placeholder: boolean;
  sort_order: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}
