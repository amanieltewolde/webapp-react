import { Trash } from "lucide-react";

export default function DeleteSong() {

    const handleDelete = e => e.preventDefault();

    return (
        <form onSubmit={handleDelete}>
            <button type="submit" className="btn border text-bg-secondary bg-gradient"><Trash /></button>
        </form>
    )
}