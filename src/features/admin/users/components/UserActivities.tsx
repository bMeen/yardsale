import { useState } from "react";
import AuctionRows from "./AuctionRows";
import BidRows from "./BidRows";
import { useProfileAuctions, useProfileBids } from "../hooks/useProfile";

function UserActivities() {
  const [activeTab, setActiveTab] = useState("auctions");
  const { count: bidsCount } = useProfileBids();
  const { count: auctionsCount } = useProfileAuctions();

  return (
    <div className="bg-card rounded-2xl">
      <ul className="border-border flex border-b">
        {["auctions", "bids"].map((tab) => (
          <li
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 cursor-pointer py-3.5 text-center text-sm font-semibold capitalize transition-colors ${
              activeTab === tab
                ? "text-primary border-primary -mb-px border-b-2"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "auctions"
              ? `Auctions (${auctionsCount ?? 0})`
              : `Bids (${bidsCount ?? 0})`}
          </li>
        ))}
      </ul>

      <div className="p-4">
        {activeTab === "auctions" && <AuctionRows />}
        {activeTab === "bids" && <BidRows />}
      </div>
    </div>
  );
}

export default UserActivities;
