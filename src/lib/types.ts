import type { User } from 'firebase/auth';

export type Product = {
  id: string;
  code: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: Record<string, string[]>; // { color: [url1, url2] }
  colors: string[];
  sizes: string[];
  isEarlyAccess?: boolean;
  launchDate?: string; // Storing as ISO string
};

export type OrderDetails = {
  firstName: string;
  lastName:string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  pinCode: string;
  phone: string;
};

// This now extends the Firebase User type
export type UserProfile = User & {
  lastOrderDetails?: OrderDetails;
};

export type SiteSettings = {
    hero: {
        title: string;
        description: string;
    },
    earlyAccess: {
        password: string;
        launchDate: Date;
    }
}

    