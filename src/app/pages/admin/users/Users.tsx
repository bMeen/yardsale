import AdminHeader from "@/components/AdminHeader";
import ProfileStatus from "@/features/admin/users/components/ProfileStatus";
import ProfileTable from "@/features/admin/users/components/ProfileTable";
import SearchInput from "@/features/auction/components/auctions/SearchInput";

function Users() {
  return (
    <div className="space-y-4">
      <AdminHeader
        title="Users"
        subtitle="Manage platform accounts and account access"
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1">
          <SearchInput placeholder="Search by name, username, email...." />
        </div>
        <ProfileStatus />
      </div>

      <ProfileTable />
    </div>
  );
}

export default Users;
