import { useState } from "react";
import { useProfileBids } from "../hooks/useProfile";
import { formatAmount, getPagination } from "@/lib/utils";
import EmptyState from "@/components/EmptyState";
import { HandCoins } from "lucide-react";
import CustomPagination from "@/components/CustomPagination";
import { Skeleton } from "@/components/ui/skeleton";
import { getImageUrl } from "@/features/auction/apiAuctions";
import type { VisibleStatus } from "@/features/auction/types";
import StatusBadge from "@/components/StatusBadge";

function BidRows() {
  const [page, setPage] = useState(1);
  const { bids, count, isLoading } = useProfileBids(page);
  const { page: currentPage, totalPages } = getPagination(page, count!);

  if (isLoading)
    return (
      <ul className="flex-1 space-y-3 px-2 py-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full shrink-0 rounded-xl" />
        ))}
      </ul>
    );

  if (bids?.length === 0)
    return (
      <EmptyState
        icon={<HandCoins size={28} />}
        title="No bids yet"
        description="This user has no bids"
      />
    );

  return (
    <div>
      <ul className="space-y-2 pb-4">
        {bids?.map((bid) => {
          const imgSrc = getImageUrl(
            bid.auction.auction_images[0]?.storage_path,
          );
          return (
            <div
              key={bid.id}
              className="hover:bg-muted/50 flex cursor-pointer items-center gap-3 rounded-xl p-3 transition-colors"
            >
              <img
                src={imgSrc}
                alt={bid.auction.title}
                className="h-10 w-10 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {bid.auction.title}
                </p>
                <p className="text-muted-foreground text-xs">
                  {bid.auction.category}
                </p>
              </div>
              <StatusBadge status={bid.auction.status as VisibleStatus} />
              <p className="shrink-0 font-mono text-sm font-semibold">
                {formatAmount(bid.amount)}
              </p>
            </div>
          );
        })}
      </ul>

      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setPage={setPage}
      />
    </div>
  );
}

export default BidRows;
