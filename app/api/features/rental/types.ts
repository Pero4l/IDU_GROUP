export type RentalStatus =
  | "available"
  | "pending"
  | "locked"
  | "rented"
  | string;

export interface RentalUser {
  id: string;
  full_name: string;
  phone_no: string;
  Profile?: {
    image: string;
    verified: boolean;
  } | null;
}

export interface Rental {
  id: string;
  title: string;
  description: string;
  propertyType: string;
  location: string;
  price: string | number;
  legalFee: number;
  cautionFee: number;
  brokeFee: number;
  agencyFee: number;
  mgtServiceCharge: number;
  inspectionFee?: number;
  priceType: string;
  status: RentalStatus;
  liked?: boolean;
  locked?: boolean;
  booked?: boolean;
  lockedAt?: string;
  images: string[];
  videos: string[];
  amenities: string[];
  createdAt: string;
  slug?: string;
  UserId: string;
  User?: RentalUser | null;
}

export interface RentedProperty {
  id: string;
  slug: string;
  title: string;
  description: string;
  propertyType: string;
  location: string;
  price: string | number;
  priceType: string;
  legalFee: string | number;
  cautionFee: string | number;
  agencyFee: string | number;
  mgtServiceCharge: string | number;
  images: string[];
  amenities: string[];
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface RentedPropertyTenant {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  state: string;
  country: string;
  image: string;
  verified: boolean;
}

export interface RentedPropertyTenancy {
  status: "active" | "expired" | "unknown" | string;
  startDate: string | null;
  endDate: string | null;
  priceType: string;
  datesDerived: boolean;
}

export interface RentedPropertyTransaction {
  id: string;
  reference: string;
  amountPaid: number;
  landlordShare: number;
  platformShare: number;
  paymentStatus: string;
  paymentMethod: string;
  paidAt: string;
}

export interface RentedPropertyDetails {
  property: RentedProperty;
  tenant: RentedPropertyTenant | null;
  tenancy: RentedPropertyTenancy;
  transaction: RentedPropertyTransaction | null;
}

export interface RentedPropertiesResponse {
  success: boolean;
  message: string;
  count: number;
  data: RentedPropertyDetails[];
}

export interface RentalListResponse {
  rentals: Rental[];
  total: number;
}

export interface RentalSearchParams {
  location?: string;
  lat?: number;
  lng?: number;
}

export interface CreateRentalPayload {
  title: string;
  description: string;
  propertyType: string;
  location: string;
  price: string | number;
  legalFee: number;
  cautionFee: number;
  brokeFee: number;
  mgtServiceCharge: number;
  inspectionFee?: number;
  priceType: string;
  status: string;
  images: File[];
  videos?: File[];
  amenities?: string[];
}

export interface CreateRentalResponse {
  success: boolean;
  message: string;
}

export interface UpdateRentalPayload {
  title?: string;
  description?: string;
  propertyType?: string;
  location?: string;
  price?: string | number;
  legalFee?: number;
  cautionFee?: number;
  brokeFee?: number;
  mgtServiceCharge?: number;
  inspectionFee?: number;
  priceType?: string;
  status?: string;
  images?: File[];
  videos?: File[];
  removedImages?: string[];
  removedVideos?: string[];
  amenities?: string[];
}

export interface ProfileCompletionError {
  needsProfileCompletion: true;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface RentalRequestOptions {
  skipAuthRedirect?: boolean;
}

export type LandlordProfile = {
  id: string;
  user_id: string;
  phone: string;
  image: string;
  coverImage: string;
};

export type LandlordListedProperties = {
  id: string;
  full_name: string;
  gender: string;
  phone_no: string;
  address: string;
  state: string;
  country: string;
  role: "landlord";
  is_active: boolean;
  is_superadmin: boolean;
  profile: LandlordProfile | null;
  rentals: Rental[];
  totalListings: number;
  createdAt: string;
  updatedAt: string;
};

export type RawRental = Partial<Omit<Rental, "images" | "videos">> & {
  _id?: string;
  userId?: string;
  images?: unknown;
  videos?: unknown;
  brokeFee?: number;
  address?: unknown;
  city?: unknown;
  state?: unknown;
  country?: unknown;
  bedrooms?: unknown;
  bathrooms?: unknown;
  added?: unknown;
  locked_at?: unknown;
  lockedAt?: unknown;
};
