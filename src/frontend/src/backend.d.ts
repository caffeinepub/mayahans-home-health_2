import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    id: bigint;
    status: BlogStatus;
    title: string;
    content: string;
    authorId: Principal;
    createdAt: bigint;
    authorName: string;
    updatedAt: bigint;
    category: string;
}
export interface BookingInput {
    clientCity: string;
    clientName: string;
    preferredDate: string;
    notes: string;
    clientPhone: string;
    preferredTime: string;
    serviceId: bigint;
}
export interface FranchiseEnquiryInput {
    investmentCapacity: string;
    city: string;
    name: string;
    email: string;
    message: string;
    contactPhone: string;
}
export interface Service {
    id: bigint;
    baseFeeINR: bigint;
    name: string;
    description: string;
    category: string;
}
export interface ProfessionalProfile {
    id: bigint;
    bio: string;
    status: ProfessionalStatus;
    principal: Principal;
    feeINR: bigint;
    city: string;
    name: string;
    createdAt: bigint;
    qualifications: string;
    experience: string;
    specialization: string;
    contactPhone: string;
}
export interface ProfessionalInput {
    bio: string;
    feeINR: bigint;
    city: string;
    name: string;
    qualifications: string;
    experience: string;
    specialization: string;
    contactPhone: string;
}
export interface FranchiseEnquiry {
    id: bigint;
    investmentCapacity: string;
    city: string;
    name: string;
    createdAt: bigint;
    email: string;
    message: string;
    contactPhone: string;
}
export interface BlogInput {
    title: string;
    content: string;
    category: string;
}
export interface Booking {
    id: bigint;
    status: BookingStatus;
    clientId: Principal;
    clientCity: string;
    clientName: string;
    createdAt: bigint;
    professionalId?: Principal;
    preferredDate: string;
    notes: string;
    clientPhone: string;
    preferredTime: string;
    serviceId: bigint;
    totalFeeINR: bigint;
}
export interface UserProfile {
    name: string;
    role: string;
}
export enum BlogStatus {
    published = "published",
    draft = "draft"
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export enum ProfessionalStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    approveProfessional(professionalId: bigint, status: ProfessionalStatus): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBlog(input: BlogInput): Promise<bigint>;
    createBooking(input: BookingInput): Promise<bigint>;
    getAllBookings(): Promise<Array<Booking>>;
    getAllFranchiseEnquiries(): Promise<Array<FranchiseEnquiry>>;
    getApprovedProfessionals(): Promise<Array<ProfessionalProfile>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyBookings(): Promise<Array<Booking>>;
    getPublishedBlogs(): Promise<Array<BlogPost>>;
    getServices(): Promise<Array<Service>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    publishBlog(blogId: bigint): Promise<void>;
    registerProfessional(input: ProfessionalInput): Promise<bigint>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitFranchiseEnquiry(input: FranchiseEnquiryInput): Promise<bigint>;
    updateBookingStatus(bookingId: bigint, status: BookingStatus): Promise<void>;
}
