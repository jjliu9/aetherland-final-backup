import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const createPageUrl = (pageName: string): string => {
  const pageMap: { [key: string]: string } = {
    'Home': '/',
    'About': '/about',
    'Building': '/building',
    'DemoRegistration': '/demo-registration',
    'GlobalTour': '/global-tour',
    'Governance': '/governance',
    'Operations': '/operations',
    'Participate': '/participate',
    'Participation': '/participation',
    'Solutions': '/solutions',
    'Why': '/why'
  };
  
  return pageMap[pageName] || '/';
};
