export interface Dog {
  id: string;
  name: string;
  breed: string;
  age: number; // in years
  ageCategory: 'Puppy' | 'Young' | 'Adult' | 'Senior';
  size: 'Small' | 'Medium' | 'Large' | 'Extra Large';
  gender: 'Male' | 'Female';
  trained: boolean;
  goodWithKids: boolean;
  active: boolean;
  description: string;
  story: string;
  personality: string[];
  health: string;
  vaccinated: boolean;
  spayedNeutered: boolean;
  imageUrl: string;
  timeInShelter: string;
  featured?: boolean;
}

export interface Application {
  id: string;
  dogId: string;
  dogName: string;
  dogImageUrl: string;
  fullName: string;
  email: string;
  phone: string;
  householdType: string; // e.g., 'Apartment', 'House with Yard', 'Condo'
  hasPets: boolean;
  experience: string; // e.g., 'First-time owner', 'Experienced'
  additionalInfo?: string;
  status: 'Pending' | 'Approved' | 'Under Review' | 'Adopted';
  dateSubmitted: string;
}

export interface Booking {
  id: string;
  serviceType: 'Training' | 'Grooming' | 'Boarding';
  petName: string;
  petBreed: string;
  ownerName: string;
  ownerEmail: string;
  date: string;
  timeSlot: string; // e.g., '10:00 AM'
  numberOfDays?: number; // for boarding
  notes?: string;
  status: 'Confirmed' | 'Pending';
  totalPrice: number;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}
