import { formatAmount, getPagination } from "@/lib/utils";
import { useState } from "react";
import { useProfileAuctions } from "../hooks/useProfile";
import CustomPagination from "@/components/CustomPagination";
import { getImageUrl } from "@/features/auction/apiAuctions";
import StatusBadge from "@/components/StatusBadge";
import EmptyState from "@/components/EmptyState";
import { Package } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { VisibleStatus } from "@/features/auction/types";

function AuctionRows() {
  const [page, setPage] = useState(1);
  const { isLoading, auctions, count } = useProfileAuctions(page);
  const { page: currentPage, totalPages } = getPagination(page, count!);

  if (isLoading)
    return (
      <ul className="flex-1 space-y-3 px-2 py-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full shrink-0 rounded-xl" />
        ))}
      </ul>
    );

  if (auctions?.length === 0)
    return (
      <ul className="px-2 py-4 md:p-4">
        <EmptyState
          icon={<Package size={28} />}
          title="No auctions here"
          description="No auctions from this user."
        />
      </ul>
    );

  return (
    <div className="space-y-3">
      <div className="space-y-1">
        {auctions?.map((auction) => {
          const displayBid =
            auction.current_price > 0
              ? auction.current_price
              : auction.starting_price;
          const imgSrc = getImageUrl(auction?.auction_images[0]?.storage_path);
          return (
            <div
              key={auction.id}
              className="hover:bg-muted/50 flex cursor-pointer items-center gap-3 rounded-xl p-3 transition-colors"
            >
              <img
                src={imgSrc}
                alt={auction.title}
                className="h-10 w-10 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{auction.title}</p>
                <p className="text-muted-foreground text-xs">
                  {auction.category} · {auction.bid_count} bid
                  {auction.bid_count !== 1 ? "s" : ""}
                </p>
              </div>
              <StatusBadge status={auction.status as VisibleStatus} />
              <p className="shrink-0 font-mono text-sm font-semibold">
                {formatAmount(displayBid)}
              </p>
            </div>
          );
        })}
      </div>

      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setPage={setPage}
      />
    </div>
  );
}

export default AuctionRows;
