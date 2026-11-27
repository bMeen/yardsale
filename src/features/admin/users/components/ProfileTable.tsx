import { Eye, Users } from "lucide-react";
import { useProfiles } from "../hooks/useProfiles";
import { Button } from "@/components/ui/button";
import { formateDate, getInitials, getPagination } from "@/lib/utils";
import UserAvatar from "@/components/UserAvatar";
import { PER_PAGE } from "@/shared/constants";
import CustomPagination from "@/components/CustomPagination";
import { useState } from "react";
import { useNavigate } from "react-router";
import StatusBadge from "@/components/StatusBadge";

function ProfileTable() {
  const [page, setPage] = useState(1);
  const { isLoading, profiles, count } = useProfiles(page);
  const { page: currentPage, totalPages } = getPagination(page, count!);
  const navigate = useNavigate();

  return (
    <div>
      <div className="bg-card border-border mb-4 overflow-hidden rounded-2xl border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted/40">
                {[
                  "S/N",
                  "Name",
                  "Status",
                  "Joined",
                  "Sales",
                  "Purchases",
                  "",
                ].map((h) => (
                  <th
                    key={h}
                    className={`text-muted-foreground py-3 text-xs font-semibold tracking-wider uppercase ${
                      ["Sales", "Purchases"].includes(h)
                        ? "px-4 text-right"
                        : "px-5 text-left"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={7} className="px-5 py-4">
                    <div className="space-y-3">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <div className="bg-muted h-10 w-10 animate-pulse rounded-full" />
                            <div className="space-y-2">
                              <div className="bg-muted h-3 w-52 animate-pulse rounded" />
                              <div className="bg-muted h-2 w-20 animate-pulse rounded" />
                            </div>
                          </div>
                          <div className="bg-muted h-4 w-24 animate-pulse rounded" />
                          <div className="bg-muted h-4 w-20 animate-pulse rounded" />
                          <div className="bg-muted h-4 w-20 animate-pulse rounded" />
                          <div className="bg-muted h-4 w-20 animate-pulse rounded" />
                          <div className="bg-muted h-4 w-10 animate-pulse rounded" />
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              )}

              {!isLoading && profiles?.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="text-muted-foreground px-5 py-16 text-center"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <Users size={28} className="opacity-50" />
                      <p className="text-sm font-semibold">No users found</p>
                      <p className="text-xs">
                        Try adjusting your search or filter settings.
                      </p>
                    </div>
                  </td>
                </tr>
              )}

              {!isLoading &&
                profiles?.length > 0 &&
                profiles.map((profile, index) => {
                  return (
                    <tr
                      key={profile.id}
                      className="hover:bg-muted/20 cursor-pointer"
                    >
                      <td className="px-4 py-4 text-sm font-semibold">
                        {(page - 1) * PER_PAGE + index + 1}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <UserAvatar
                            url={profile.avatar_url || ""}
                            fallback={getInitials(profile.full_name)}
                          />

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold">
                              {profile.full_name}
                            </p>
                            <p className="text-muted-foreground font-mono text-xs">
                              @{profile.username}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={profile.status} />
                      </td>

                      <td className="text-muted-foreground px-5 py-4 text-sm">
                        {formateDate(new Date(profile.created_at))}
                      </td>

                      <td className="px-4 py-4 text-right text-sm font-semibold">
                        {profile.sold_count}
                      </td>

                      <td className="px-4 py-4 text-right text-sm font-semibold">
                        {profile.won_count}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <Button
                          size="sm"
                          variant="link"
                          onClick={() => navigate(`/admin/users/${profile.id}`)}
                        >
                          <Eye size={12} /> View
                        </Button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>

      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setPage={setPage}
      />
    </div>
  );
}

export default ProfileTable;
