export interface NavItem {
  label: string;
  href: string;
}

export interface EdDeskFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  url?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  iconName: string;
  deliverables: string[];
  techStack: string[];
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  serviceType: string;
  budget: string;
  message: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  message: string;
}
