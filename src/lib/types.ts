export type BloodBank = {
  id: string;
  name: string;
  location: string;
  contact: string;
  inventory: {
    "A+": number;
    "A-": number;
    "B+": number;
    "B-": number;
    "AB+": number;
    "AB-": number;
    "O+": number;
    "O-": number;
  };
};

export type Donor = {
  id: string;
  name: string;
  bloodGroup: string;
  location: string;
  contact: string;
  lastDonationDate: string;
  isAvailable: boolean;
};
