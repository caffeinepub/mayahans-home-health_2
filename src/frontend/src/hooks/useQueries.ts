import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  BlogInput,
  BookingInput,
  BookingStatus,
  FranchiseEnquiryInput,
  ProfessionalInput,
  ProfessionalStatus,
} from "../backend.d";
import { useActor } from "./useActor";

// ── Services ─────────────────────────────────────────────────

export function useGetServices() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getServices();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

// ── Bookings ──────────────────────────────────────────────────

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: BookingInput) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.createBooking(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["allBookings"] });
    },
  });
}

export function useGetMyBookings() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["myBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllBookings() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateBookingStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      bookingId,
      status,
    }: {
      bookingId: bigint;
      status: BookingStatus;
    }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.updateBookingStatus(bookingId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allBookings"] });
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
    },
  });
}

// ── Professionals ─────────────────────────────────────────────

export function useRegisterProfessional() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProfessionalInput) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.registerProfessional(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approvedProfessionals"] });
    },
  });
}

export function useGetApprovedProfessionals() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["approvedProfessionals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getApprovedProfessionals();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useApproveProfessional() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      professionalId,
      status,
    }: {
      professionalId: bigint;
      status: ProfessionalStatus;
    }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.approveProfessional(professionalId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approvedProfessionals"] });
    },
  });
}

// ── Blogs ─────────────────────────────────────────────────────

export function useGetPublishedBlogs() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["publishedBlogs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublishedBlogs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBlog() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: BlogInput) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.createBlog(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishedBlogs"] });
    },
  });
}

export function usePublishBlog() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (blogId: bigint) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.publishBlog(blogId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishedBlogs"] });
    },
  });
}

// ── Franchise ─────────────────────────────────────────────────

export function useSubmitFranchiseEnquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (input: FranchiseEnquiryInput) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.submitFranchiseEnquiry(input);
    },
  });
}

export function useGetAllFranchiseEnquiries() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["franchiseEnquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFranchiseEnquiries();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── User & Auth ───────────────────────────────────────────────

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60 * 1000,
  });
}

export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["callerUserRole"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60 * 1000,
  });
}

export function useGetCallerProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveCallerProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: { name: string; role: string }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}
