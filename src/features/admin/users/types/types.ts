import type { AuctionBid, FullAuction } from "@/features/auction/types";
import type { Database } from "@/shared/supabase/database.types";

export interface GetUsersParams {
  page?: number;
  search?: string;
  status?: ProfileStatus | "ALL";
}
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type ProfileStatus = Database["public"]["Enums"]["profile_status"];
export type AdminSetStatus = Extract<ProfileStatus, "ACTIVE" | "SUSPENDED">;

export type ProfileDetails = {
  wallet: {
    reserved: number;
    available: number;
  };
  profile: Profile;
};

export type ProfileBid = AuctionBid & {
  auction: FullAuction;
};
