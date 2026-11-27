import { useSearchParams } from "react-router";
import type { ProfileStatus } from "../types/types";
import { useQuery } from "@tanstack/react-query";
import { getProfiles } from "../api/usersApi";

export function useProfiles(page?: number) {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") ?? undefined;
  const status =
    (searchParams.get("status") as ProfileStatus | "ALL") ?? undefined;

  const {
    isLoading,
    data: { data: profiles, count } = { data: [], count: 0 },
  } = useQuery({
    queryKey: ["profiles", search, status, page],
    queryFn: () => getProfiles({ page, search, status }),
  });

  return { isLoading, profiles, count };
}
