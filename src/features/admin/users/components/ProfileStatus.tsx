import { Button } from "@/components/ui/button";
import { useSearchParams } from "react-router";

function ProfileStatus() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStatus = searchParams.get("status") || "ALL";

  function handleSetCategory(value: string) {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("status", value);
    } else {
      params.delete("status");
    }

    params.delete("page");
    setSearchParams(params);
  }

  return (
    <div className="flex scrollbar-none gap-3 overflow-x-auto">
      {["ALL", "ACTIVE", "SUSPENDED", "DEACTIVATED"].map((status) => (
        <Button
          key={status}
          size="lg"
          variant={currentStatus === status ? "default" : "secondary"}
          className={`rounded-full capitalize hover:cursor-pointer`}
          onClick={() => handleSetCategory(status)}
        >
          {status.toLowerCase()}
        </Button>
      ))}
    </div>
  );
}

export default ProfileStatus;
