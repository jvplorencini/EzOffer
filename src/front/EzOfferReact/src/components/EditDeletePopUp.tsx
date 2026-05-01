import '../styles/editdeletepopup.css';

interface EditDeletePopUpProps {
    id: number;
    produto: any;
    onEdit: () => void;
    onDelete: () => void;
    onClose: () => void;
}

export default function EditDeletePopUp({ onEdit, onDelete, onClose }: EditDeletePopUpProps) {
    return (
        <div
            className="popupContainer d-flex flex-column justify-content-between"
            onMouseLeave={onClose} // close popup when mouse leaves
        >
            <div
                className="d-flex align-items-center justify-content-between cursor-pointer"
                onClick={() => {
                    onEdit();
                    onClose();
                }}
            >
                <p className="textoPopUp">Editar</p>
                <i className="fa-solid fa-pencil"></i>
            </div>

            <hr />

            <div
                className="d-flex align-items-center justify-content-between cursor-pointer"
                onClick={() => {
                    onDelete();
                    onClose();
                }}
            >
                <p className="textoPopUp vermelho">Deletar</p>
                <i className="fa-solid fa-trash-can vermelho"></i>
            </div>
        </div>
    );
}
