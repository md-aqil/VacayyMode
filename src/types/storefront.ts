export type CurrencyCode = "THB" | "USD" | "EUR" | "GBP" | "CHF" | "AUD";

export type MealPlanCode = "RO" | "BB" | "HB" | "FB";

export interface HotelRoomOption {
  id: string;
  name: string;
  specs: string;
  maxOccupancy: string;
  mealPlan: MealPlanCode;
  mealPlanLabel: string;
  refundable: boolean;
  cancellationNote: string;
  rackTotalThb: number;
  totalThb: number;
  nightlyThb: number;
  image: string;
}

export interface HotelListing {
  code: string;
  name: string;
  destination: string;
  zone: string;
  address: string;
  distanceCenter: string;
  stars: number;
  starBadge: string;
  reviewScore: number;
  reviewCount: number;
  nightlyThb: number;
  totalStayThb: number;
  freeCancellation: boolean;
  breakfastIncluded: boolean;
  recommended?: boolean;
  highlightTags: string[];
  mealPlans: MealPlanCode[];
  landmarks: string[];
  facilities: string[];
  description: string;
  images: string[];
  rooms: HotelRoomOption[];
}

export interface PackageItineraryDay {
  day: number;
  title: string;
  hotel?: string;
  meals: string;
  description: string;
}

export interface HolidayPackage {
  slug: string;
  title: string;
  subtitleHighlight: string;
  destinationKey: "phuket" | "krabi" | "bangkok-samui" | "chiang-mai";
  destinationsLabel: string;
  nights: number;
  days: number;
  durationLabel: string;
  rating: number;
  reviewCount: number;
  priceThb: number;
  childPriceThb: number;
  luxuryUpgradeThb: number;
  summary: string;
  image: string;
  gallery: string[];
  highlights: { icon: string; label: string }[];
  itinerary: PackageItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  cancellationPolicy: string;
}

export interface QuoteItem {
  id: string;
  hotelCode: string;
  hotelName: string;
  roomName: string;
  nights: number;
  refundable: boolean;
  priceThb: number;
}

export interface BookingRecord {
  ref: string;
  fileNumber: string;
  type: "HOTEL" | "PACKAGE";
  title: string;
  subtitle: string;
  dates: string;
  checkIn: string;
  checkOut: string;
  leadEmail: string;
  leadGuest: string;
  guestsList: string;
  specialRequests: string;
  status: "Confirmed" | "Pending" | "Cancelled" | "Refunded";
  baseFareThb: number;
  taxesThb: number;
  loyaltyDiscountThb: number;
  totalThb: number;
  paymentMethod: string;
  transactionId: string;
  billingEntity: string;
  cancellationPolicy: string;
  image: string;
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: "B2C_CUSTOMER" | "B2B_AGENT";
  agencyName?: string;
  tatLicense?: string;
  creditLimitThb?: number;
  usedBalanceThb?: number;
  loyaltyPoints: number;
}
