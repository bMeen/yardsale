import { useModal } from "@/components/custom-modal/context";
import type { AdminSetStatus } from "../types/types";
import { Button } from "@/components/ui/button";
import { Ban, UserCheck } from "lucide-react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useAdminSetProfileStatus } from "../hooks/useProfile";

function SetStatusModal({ status }: { status: AdminSetStatus }) {
  const isSuspend = status === "SUSPENDED";
  const { close } = useModal();
  const [reason, setReason] = useState("");
  const { isPending, setStatus } = useAdminSetProfileStatus();

  const handleUserModeration = (status: AdminSetStatus) => {
    setStatus(
      {
        status,
        reason,
      },
      {
        onSuccess: () => close?.(),
        onError: () => close?.(),
      },
    );
  };

  return (
    <div className="space-y-4 p-4 md:p-0">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${isSuspend ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}
      >
        {isSuspend ? <Ban size={13} /> : <UserCheck size={13} />}
      </div>

      <div>
        <h3 className="font-display text-xl font-bold">
          {isSuspend ? "Suspend Account" : "Reactivate Account"}
        </h3>
        <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
          {isSuspend
            ? "Suspend this account? They will not be able to create auctions or place bids while suspended."
            : "Reactivate this account? They will regain full platform access."}
        </p>
      </div>

      {isSuspend && (
        <Field>
          <FieldLabel>Reason (Optional)</FieldLabel>
          <Textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="bg-muted focus:ring-none h-20 resize-none border-transparent focus:bg-white"
            rows={10}
          />
        </Field>
      )}

      <div className="flex gap-3">
        <Button
          variant="secondary"
          className="h-11 flex-1 cursor-pointer"
          onClick={close}
        >
          Close
        </Button>
        <Button
          onClick={() => handleUserModeration(status)}
          className="h-11 flex-1 cursor-pointer"
          variant={isSuspend ? "destructive" : "default"}
          disabled={isPending}
        >
          {isSuspend ? "Suspend" : "Reactivate"}
        </Button>
      </div>
    </div>
  );
}

export default SetStatusModal;
