import { getInitials, formateDate } from "@/lib/utils";
import type { ProfileDetails } from "../types/types";
import StatusBadge from "@/components/StatusBadge";

function UserDetails({ profile }: { profile: ProfileDetails["profile"] }) {
  return (
    <div className="flex items-center gap-4">
      <div className="bg-muted flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl">
        {profile.avatar_url ? (
          <img
            src={profile.avatar_url}
            alt={profile.full_name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-muted-foreground text-xl font-semibold md:text-3xl">
            {getInitials(profile.full_name ?? "")}
          </span>
        )}
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="font-display text-[2rem] leading-none font-bold tracking-tight uppercase">
            {profile.full_name}
          </h1>
          <StatusBadge status={profile.status} />
        </div>

        <p className="text-muted-foreground mt-0.5 font-mono text-xs">
          @{profile.username} · User since{" "}
          {formateDate(new Date(profile.created_at))}
        </p>
      </div>
    </div>
  );
}

export default UserDetails;
