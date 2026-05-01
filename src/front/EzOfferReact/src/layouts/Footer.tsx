import { Link } from 'react-router-dom';
import '../styles/footer.css'

export default function Footer(){
    return (
            <footer className="d-flex justify-content-between py-5 branco bg-azul px-5">
                <div className="d-flex flex-column justify-content-between">
                    <div className="redes d-flex justify-content-between">
                        <i className="redeIcon fa-brands fa-x-twitter"></i>
                        <i className="redeIcon fa-brands fa-instagram"></i>
                        <i className="redeIcon fa-brands fa-youtube"></i>
                        <i className="redeIcon fa-brands fa-linkedin"></i>
                    </div>
                    <h1>EzOffer</h1>
                    <p>©EzOffer 2025</p>
                </div>
                <div>
                    <h4>Usuários</h4>
                    <div className="d-flex flex-column justify-content-around">
                        <Link className="pb-2 text-decoration-none branco" to="/">Como Comprar</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Como Vender</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Proteção do consumidor</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Acompanhar pedidos</Link>
                    </div>
                </div>
                <div>
                    <h4>Entregadores</h4>
                    <div className="d-flex flex-column justify-content-around">
                        <Link className="pb-2 text-decoration-none branco" to="/">Como Entregar</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Entregas</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Pagamento</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Guia</Link>
                    </div>
                </div>
                <div>
                    <h4>Suporte</h4>
                    <div className="d-flex flex-column justify-content-around">
                        <Link className="pb-2 text-decoration-none branco" to="/">Centro de Ajuda</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Contato</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Política de privacidade</Link>
                        <Link className="pb-2 text-decoration-none branco" to="/">Termos de serviço</Link>
                    </div>
                </div>
            </footer>
    );
}