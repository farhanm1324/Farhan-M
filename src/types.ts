export interface PortfolioItem {
  id: string;
  title: string;
  category: 'youtube' | 'instagram-reels' | 'podcast' | 'islamic' | 'ads' | 'corporate' | 'wedding' | 'website';
  thumbnailUrl: string;
  videoUrl?: string;
  description: string;
  softwareUsed: string[];
  duration: string;
  clientReview?: {
    author: string;
    rating: number;
    text: string;
    country: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  avatarUrl: string;
  companyLogo: string;
  company: string;
  country: string;
}

export interface PricingPlan {
  id: string;
  name: 'Basic' | 'Standard' | 'Premium' | 'Enterprise';
  price: string;
  deliveryTime: string;
  revisions: string;
  videoLength: string;
  motionGraphics: boolean;
  subtitles: boolean;
  thumbnail: boolean;
  sourceFile: boolean;
  prioritySupport: boolean;
  features: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Video Editing' | 'Website Development' | 'Content Creation' | 'Business Tips' | 'AI Tools' | 'Islamic Content';
  summary: string;
  content: string;
  imageUrl: string;
  date: string;
  readTime: string;
  views: number;
  likes: number;
}

export interface Order {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  company?: string;
  projectType: 'video' | 'website' | 'design';
  serviceCategory: string;
  deadline: string;
  budget: string;
  driveLink?: string;
  referenceLink?: string;
  description: string;
  preferredLanguage: string;
  aspectRatio?: string;
  resolution?: string;
  frameRate?: string;
  voiceOverRequired: boolean;
  subtitlesRequired: boolean;
  motionGraphicsRequired: boolean;
  brandGuidelinesUrl?: string;
  additionalNotes?: string;
  couponCode?: string;
  status: 'Received' | 'Planning' | 'Editing' | 'Review' | 'Revision' | 'Rendering' | 'Quality Check' | 'Completed';
  createdAt: string;
  progressPercentage: number;
  uploadedFiles?: { name: string; size: string; type: string; url: string }[];
  priceCalculated?: number;
}

export interface Message {
  id: string;
  sender: 'client' | 'admin';
  text: string;
  timestamp: string;
  senderName: string;
}

export interface Invoice {
  id: string;
  orderId: string;
  clientName: string;
  clientEmail: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
  dueDate: string;
  items: { description: string; amount: number }[];
}

export interface Meeting {
  id: string;
  clientName: string;
  clientEmail: string;
  date: string;
  time: string;
  platform: 'Google Meet' | 'Zoom' | 'Teams';
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Coupon {
  code: string;
  discount: number;
  description?: string;
}
