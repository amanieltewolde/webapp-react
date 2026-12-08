import { User } from "lucide-react";

export default function AdminAvatar() {
    return (
        <div className="d-flex text-white gap-2">
            <User />
            <p className="h6">Admin</p>
        </div>
    )
}