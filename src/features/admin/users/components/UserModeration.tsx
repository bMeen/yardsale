import { Ban, UserCheck } from "lucide-react";
import type { ProfileStatus } from "../types/types";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/custom-modal/Modal";
import SetStatusModal from "./SetStatusModal";

function UserModeration({ status }: { status: ProfileStatus }) {
  const baseActionButton =
    "flex items-center gap-1.5 px-4 h-9 rounded-xl border text-sm font-medium disabled:opacity-40 transition-colors";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Modal>
        <Modal.Trigger>
          <Button
            disabled={status === "DEACTIVATED" || status === "SUSPENDED"}
            className={`${baseActionButton} bg-amber-50 text-amber-700 hover:bg-amber-100`}
          >
            <Ban size={13} />
            Suspend
          </Button>
        </Modal.Trigger>

        <Modal.Content>
          <SetStatusModal status="SUSPENDED" />
        </Modal.Content>
      </Modal>

      <Modal>
        <Modal.Trigger>
          <Button
            disabled={status === "ACTIVE"}
            className={`${baseActionButton} bg-emerald-50 text-emerald-700 hover:bg-emerald-100`}
          >
            <UserCheck size={13} />
            Reactivate
          </Button>
        </Modal.Trigger>
        <Modal.Content>
          <SetStatusModal status="ACTIVE" />
        </Modal.Content>
      </Modal>
    </div>
  );
}
export default UserModeration;
