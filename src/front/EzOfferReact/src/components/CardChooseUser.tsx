import IconUser from "./IconUser"
import ButtonGreen from "./ButtonGreen"

type Props = {
    tipo: string,
    titulo: string,
    descricao: string,
    pagina: string,
    texto: string
}

export default function cardchooseuser({tipo, titulo, descricao, pagina, texto}: Props){
    return(
        <div style={{border: "solid black 2px", height: "500px"}} className="divCardChoose d-flex flex-column justify-content-around align-items-center border bg-branco rounded p-4 m-5 my-4">
            <IconUser tipo={tipo}/>
            <h3>{titulo}</h3>
            <p>{descricao}</p>
            <ButtonGreen texto={texto} pagina={pagina} width='350px'/>
        </div>
    )
}