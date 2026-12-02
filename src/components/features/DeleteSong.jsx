import { Trash } from "lucide-react";
import { backendApi } from "../../lib/utilities/vars";

export default function DeleteSong({ id }) {


    const handleDelete = async (e) => {
        e.preventDefault();

        const response = await fetch(`${backendApi}songs/${id}`, {
            method: 'DELETE',
        })
        console.log(response.status)
    }

    return (
        <form onSubmit={handleDelete}>
            <button type="submit" className="btn border text-bg-secondary bg-gradient"><Trash /></button>
        </form>
    )
}