import '../styles/userbox.css';
export default function Notification(){
    return(
        <div className="notifNavDiv d-flex flex-column align-items-center bg-branco preto rounded position-absolute z-1 p-2">
            <h4>Notificações</h4>
            <div><p>Recebeu mensagem da conversa 1</p></div>
            <div><p>Recebeu mensagem da conversa 2</p></div>
            <div><p>Recebeu mensagem da conversa 3</p></div>
            <div><p>Recebeu mensagem da conversa 4</p></div>
        </div>
    )
}