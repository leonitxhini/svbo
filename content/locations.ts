export interface Location {
  id: string;
  name: string;
  slug: string;
  address: {
    street: string;
    city: string;
    zip: string;
    full: string;
  };
  phone: string;
  email: string;
  hours?: string;
  mapUrl: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export const locations: Location[] = [
  {
    id: "offenbach",
    name: "Offenbach",
    slug: "offenbach",
    address: {
      street: "Sprendlinger Landstraße 178",
      city: "Offenbach am Main",
      zip: "63069",
      full: "Sprendlinger Landstraße 178, 63069 Offenbach am Main"
    },
    phone: "069/238 152 29",
    email: "info@svbo-kfz.de",
    hours: "nach Vereinbarung",
    mapUrl: "https://maps.google.com/?q=Sprendlinger+Landstraße+178,+63069+Offenbach+am+Main",
    coordinates: {
      lat: 50.1076,
      lng: 8.7665
    }
  },
  {
    id: "frankfurt",
    name: "Frankfurt",
    slug: "frankfurt",
    address: {
      street: "Bergerstraße 283",
      city: "Frankfurt am Main",
      zip: "60385",
      full: "Bergerstraße 283, 60385 Frankfurt am Main"
    },
    phone: "069/780 555 99",
    email: "info@svbo-kfz.de",
    hours: "nach Vereinbarung",
    mapUrl: "https://maps.google.com/?q=Bergerstraße+283,+60385+Frankfurt+am+Main",
    coordinates: {
      lat: 50.1109,
      lng: 8.6821
    }
  },
  {
    id: "hanau",
    name: "Hanau",
    slug: "hanau",
    address: {
      street: "Glauburgstraße 15",
      city: "Hanau",
      zip: "63450",
      full: "Glauburgstraße 15, 63450 Hanau"
    },
    phone: "06181/44 07 833",
    email: "info@svbo-kfz.de",
    hours: "nach Vereinbarung",
    mapUrl: "https://maps.google.com/?q=Glauburgstraße+15,+63450+Hanau",
    coordinates: {
      lat: 50.1328,
      lng: 8.9169
    }
  },
  {
    id: "bonn",
    name: "Bonn",
    slug: "bonn",
    address: {
      street: "Fritz-Schäffer-Straße 1",
      city: "Bonn",
      zip: "53113",
      full: "Fritz-Schäffer-Straße 1, 53113 Bonn"
    },
    phone: "0228/972 748 85",
    email: "info@svbo-kfz.de",
    hours: "nach Vereinbarung",
    mapUrl: "https://maps.google.com/?q=Fritz-Schäffer-Straße+1,+53113+Bonn",
    coordinates: {
      lat: 50.7374,
      lng: 7.0982
    }
  },
  {
    id: "dietzenbach",
    name: "Dietzenbach",
    slug: "dietzenbach",
    address: {
      street: "Philipp-Reis-Str. 7",
      city: "Dietzenbach",
      zip: "63128",
      full: "Philipp-Reis-Str. 7, 63128 Dietzenbach"
    },
    phone: "06074/805 99 86",
    email: "info@svbo-kfz.de",
    hours: "nach Vereinbarung",
    mapUrl: "https://maps.google.com/?q=Philipp-Reis-Str.+7,+63128+Dietzenbach",
    coordinates: {
      lat: 50.0097,
      lng: 8.7778
    }
  }
];

export const mainPhone = "069/238 152 29";
export const mainEmail = "info@svbo-kfz.de";

