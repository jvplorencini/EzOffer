import { Link } from "react-router-dom";

type Props = {
    disabled?: boolean;
    pagina?: string;
    texto: string;
    type?: "button" | "submit" | "reset";
    width: string;
    onClick?: () => void; // Adicione esta linha se quiser suporte a onClick
}

export default function ButtonGreen({pagina, texto, type, width, onClick, disabled}: Props){
    const button = (
        <button 
            style={{ width, fontSize: "24px"}} 
            type={type || "button"} 
            className="bg-verde branco border border rounded"
            onClick={onClick}
            disabled={disabled}
        >
            {texto}
        </button>
    );
    
    return pagina ? <Link to={pagina}>{button}</Link> : button;
}