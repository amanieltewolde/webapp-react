import { Trash } from "lucide-react";
import { backendApi } from "../../lib/utilities/vars";
import { toast } from "react-toastify";
import { Slide } from "react-toastify";

export default function DeleteSong({ id, navigate }) {


    const handleDelete = async (e) => {
        e.preventDefault();

        // Step conferma cancellazione elemento
        const cancelConfirmed = confirm('Stai per eliminare questo elemento.\nVuoi procedere?')
        if (!cancelConfirmed) return;


        await fetch(`${backendApi}songs/${id}`, {
            method: 'DELETE',
        })

        navigate('/songs')
        toast.success('Cancellato con successo', {
            position: "bottom-left",
            autoClose: 4000,
            theme: "light",
            transition: Slide,
        });
    }

    return (
        <form className="mb-3" onSubmit={handleDelete}>
            <button type="submit" className="btn border text-bg-secondary bg-gradient"><Trash /></button>
        </form>
    )
}