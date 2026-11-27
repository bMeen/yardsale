import { formatAmount } from "@/lib/utils";
import { useProfile } from "../hooks/useProfile";

function UserWallet() {
  const { profileDetails } = useProfile();
  if (!profileDetails) return;
  const { wallet } = profileDetails;

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-card rounded-2xl p-5">
        <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
          Available Balance
        </p>
        <p className="font-display mt-2 text-3xl font-bold">
          {formatAmount(wallet.available)}
        </p>
      </div>
      <div className="bg-card rounded-2xl p-5">
        <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
          Reserved Balance
        </p>
        <p className="font-display mt-2 text-3xl font-bold">
          {formatAmount(wallet.reserved)}
        </p>
        {wallet.reserved > 0 && (
          <p className="mt-1.5 text-xs font-medium text-amber-600">
            Active bid reservations
          </p>
        )}
      </div>
    </div>
  );
}

export default UserWallet;
