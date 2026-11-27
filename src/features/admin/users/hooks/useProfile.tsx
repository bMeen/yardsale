import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProfileAuctions,
  getProfileBids,
  getProfileById,
  setProfileStatus,
} from "../api/usersApi";
import { useParams } from "react-router";
import type { AdminSetStatus } from "../types/types";
import { useToast } from "@/shared/hooks/useToast";
import type { PostgrestError } from "@supabase/supabase-js";

export function useProfile() {
  const { id } = useParams();

  const { isLoading, data: profileDetails } = useQuery({
    queryKey: ["profile", id],
    queryFn: () => getProfileById(id),
  });

  return { isLoading, profileDetails };
}

export function useAdminSetProfileStatus() {
  const { id } = useParams();
  const { toastError, toastSuccess } = useToast();
  const queryClient = useQueryClient();

  const { isPending, mutate: setStatus } = useMutation({
    mutationFn: ({
      status,
      reason,
    }: {
      status: AdminSetStatus;
      reason?: string;
    }) =>
      setProfileStatus({
        profileId: id as string,
        status,
        reason,
      }),

    onSuccess: () => {
      toastSuccess("Success", "User Status Updated Successfully");
      queryClient.invalidateQueries({
        queryKey: ["profile", id],
      });
    },

    onError: (error: PostgrestError) => {
      toastError(error);
    },
  });

  return { isPending, setStatus };
}

export function useProfileAuctions(page: number = 1) {
  const { id } = useParams();
  const {
    isLoading,
    error,
    data: { data: auctions, count } = { data: [], count: 0 },
  } = useQuery({
    queryKey: ["profile-auctions", id, page],
    queryFn: () => getProfileAuctions({ id: id as string, page }),
  });

  return { isLoading, error, auctions, count };
}

export function useProfileBids(page: number = 1) {
  const { id } = useParams();

  const { isLoading, data: { data: bids, count } = { data: [], count: 0 } } =
    useQuery({
      queryKey: ["bids", id, page],
      queryFn: () => getProfileBids({ id: id as string, page }),
    });

  return { isLoading, bids, count };
}
