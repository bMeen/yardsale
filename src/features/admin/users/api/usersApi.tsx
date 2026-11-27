import { PER_PAGE } from "@/shared/constants";
import supabase from "@/shared/supabase/client";
import type {
  GetUsersParams,
  ProfileDetails,
  AdminSetStatus,
  ProfileBid,
} from "../types/types";
import type { FullAuction } from "@/features/auction/types";

export async function getProfiles({
  page = 1,
  search,
  status,
}: GetUsersParams) {
  const from = (page - 1) * PER_PAGE;
  const to = from + PER_PAGE - 1;

  let query = supabase
    .from("profiles")
    .select("*", { count: "exact" })
    .neq("role", "ADMIN");

  if (search) {
    query = query.or(
      `full_name.ilike.%${search}%,username.ilike.%${search}%email.ilike.%${search}%`,
    );
  }

  if (status && status !== "ALL") {
    query = query.eq("status", status);
  }

  query = query.range(from, to);

  const { data, error, count } = await query;

  if (error) throw error;

  return { data, count };
}

export async function getProfileById(id: string | undefined) {
  if (!id) return;
  console.log("YESSS");
  const { data, error } = await supabase.rpc("get_admin_user_detail", {
    target_profile_id: id,
  });

  if (error) throw error;

  return data as unknown as ProfileDetails;
}

export async function setProfileStatus({
  profileId,
  status,
  reason,
}: {
  profileId: string;
  status: AdminSetStatus;
  reason?: string;
}) {
  const { data, error } = await supabase.rpc("admin_set_user_status", {
    p_target_profile_id: profileId,
    p_new_status: status,
    ...(reason ? { p_reason: reason } : {}),
  });

  if (error) throw error;
  return data;
}

export async function getProfileAuctions({
  id,
  page = 1,
}: {
  id: string;
  page: number;
}) {
  const { data, error } = await supabase.rpc("get_my_auctions", {
    p_page: page,
    p_target_profile_id: id,
  });

  if (error) throw error;

  return {
    data: data
      ? data.map((row) => row.auction as unknown as FullAuction)
      : null,
    count: data?.[0]?.total_count ?? 0,
  };
}

export async function getProfileBids({
  id,
  page = 1,
}: {
  id: string;
  page: number;
}) {
  const from = (page - 1) * PER_PAGE;
  const to = from + PER_PAGE - 1;

  const { data, error, count } = await supabase
    .from("bids")
    .select(
      `
  id,
  amount,
  status,
  created_at,
  auction:auctions!bids_auction_id_fkey (
    title,
    category,
    status,
    auction_images (
      storage_path,
      display_order
    )
  )
`,
      { count: "exact" },
    )
    .eq("bidder_id", id)
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;

  return { data: data as unknown as ProfileBid[], count };
}
