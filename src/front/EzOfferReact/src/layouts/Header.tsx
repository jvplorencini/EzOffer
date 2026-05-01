import { Link } from 'react-router-dom';
import LoggedOut from './LoggedOut';
import LoggedIn from './LoggedIn';
import { useAuth } from '../context/AuthContext';

export default function Header() {
    const { user } = useAuth();
    return (
        <header className="d-flex justify-content-between align-items-center py-1 branco bg-azul px-5">
            <nav className="navbar d-flex justify-content-between">
                <h1><Link to="/" className="text-decoration-none verde">EzOffer</Link></h1>
                <div className="navlinks d-flex justify-content-around align-items-center">
                </div>
            </nav>
            <div id="emailNav" className="d-flex justify-content-between align-items-center">
                {user ? <LoggedIn /> : <LoggedOut />}
            </div>
        </header>
    );
}
