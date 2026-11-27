import type { ProfileStatus } from "@/features/admin/users/types/types";
import type { VisibleStatus } from "@/features/auction/types";
import { STATUS_PILL } from "@/shared/constants";

function StatusBadge({ status }: { status: ProfileStatus | VisibleStatus }) {
  const pill = STATUS_PILL[status] ?? "bg-stone-100 text-stone-500";
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${pill}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
