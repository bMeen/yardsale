import EmptyState from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import UserActivities from "@/features/admin/users/components/UserActivities";
import UserDetails from "@/features/admin/users/components/UserDetails";
import UserModeration from "@/features/admin/users/components/UserModeration";
import UserWallet from "@/features/admin/users/components/UserWallet";
import { useProfile } from "@/features/admin/users/hooks/useProfile";
import { ChevronLeft, UserRoundXIcon } from "lucide-react";
import { useNavigate } from "react-router";

function User() {
  const navigate = useNavigate();
  const { isLoading, profileDetails } = useProfile();

  if (isLoading)
    return (
      <div className="flex h-full flex-col gap-5">
        <Skeleton className="h-30 w-full" />
        <div className="flex gap-10">
          <Skeleton className="h-30 w-full" />
          <Skeleton className="h-30 w-full" />
        </div>
        <Skeleton className="h-full w-full flex-1" />
      </div>
    );

  if (!profileDetails)
    return (
      <EmptyState
        icon={<UserRoundXIcon size={28} />}
        title="User Not Found"
        description="There is no profile for this user"
      />
    );

  return (
    <div className="space-y-6">
      <Button variant="link" onClick={() => navigate(`/admin/users`)}>
        <ChevronLeft size={15} />
        Back
      </Button>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <UserDetails profile={profileDetails?.profile} />
        <UserModeration status={profileDetails?.profile.status} />
      </div>

      <UserWallet />

      <UserActivities />
    </div>
  );
}

export default User;
