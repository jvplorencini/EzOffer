import { Link } from "react-router-dom";
import '../styles/userbox.css';

type UserListProps = {
    title: string | null;
};

export default function UserOptions({ title }: UserListProps) {
    if (title === 'comprador') {
        return (
            <div>
                <Link className="linksUserNav preto text-decoration-none" to="/chat">
                    <div className='userNavDivs p-2 d-flex justify-content-between align-items-center rounded-top'>
                        Conversas <i className="fa-solid fa-comment" />
                    </div>
                </Link>
				<Link className="linksUserNav preto text-decoration-none" to="/myOrders">
					<div className='userNavDivs p-2 d-flex justify-content-between align-items-center'>
						Meus pedidos <i className="fa-solid fa-basket-shopping" />
					</div>
				</Link>
                <Link className='linksUserNav preto text-decoration-none' to="/products">
                    <div className='userNavDivs p-2 d-flex justify-content-between align-items-center'>
                        Meus anúncios <i className="fa-solid fa-bullhorn" />
                    </div>
                </Link>
            </div>
        );
    } else {
        return (
            <div>
                <Link to="/deliveries" className='linksUserNav preto text-decoration-none'>
                    <div className='userNavDivs p-2 d-flex justify-content-between align-items-center'>
                        Entregas <i className="fa-solid fa-truck" />
                    </div>
                </Link>
            </div>
        );
    }
}
