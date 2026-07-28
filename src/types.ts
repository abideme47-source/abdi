export interface Service {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  iconName: string;
  image: string;
  overview: string;
  benefits: string[];
  process: string[];
  recovery: string;
  duration?: string;
  suitableFor?: string;
}

export interface EducationalTopic {
  id: string;
  title: string;
  subtitle: string;
  readTime: string;
  image: string;
  summary: string;
  keyTakeaways: string[];
  detailedContent: {
    heading: string;
    paragraph: string;
  }[];
}

export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
