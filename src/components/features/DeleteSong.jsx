import { Trash } from "lucide-react";
import { backendApi } from "../../lib/utilities/vars";

export default function DeleteSong({ id }) {


    const handleDelete = async (e) => {
        e.preventDefault();

        // Step conferma cancellazione elemento
        const cancelConfirmed = confirm('Stai per eliminare questo elemento.\nVuoi procedere?')
        if (!cancelConfirmed) return;

        const response = await fetch(`${backendApi}songs/${id}`, {
            method: 'DELETE',
        })
        console.log(response.status)


    }

    return (
        <form className="mb-3" onSubmit={handleDelete}>
            <button type="submit" className="btn border text-bg-secondary bg-gradient"><Trash /></button>
        </form>
    )
}