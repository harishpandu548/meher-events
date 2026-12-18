import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const COMPANY = {
  name: "Meher Events",
  instagramHandle: "@meher.events",
  instagramUrl: "https://www.instagram.com/meher.events/",
  address: "Golnaka, Amberpet, Hyderabad – 500044, India",
  phones: ["+91 6303097580", "+91 8374436565"],
  whatsappNumber: "916303097580",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Golnaka%2C+Amberpet%2C+Hyderabad+500044%2C+India",
};

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function waHref(phone: string) {
  return `https://wa.me/${phone.replace(/[^\d]/g, "")}`;
}
