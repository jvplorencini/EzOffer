import { useEffect, useState } from 'react';
import '../styles/userbox.css';
import UserOptions from './UserOptions';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function UserMenu() {
    const { setUser } = useAuth();
    const navigate = useNavigate();
    const [type, setType] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedType = sessionStorage.getItem('tipo');
        setType(storedType);
        setLoading(false);
    }, []);

    const handleLogout = () => {
        setUser(null);
        sessionStorage.removeItem('id');
        sessionStorage.removeItem('tipo');
        navigate('/');
    };

    if (loading) {
        return null;
    }

    return (
        <div className="userNavDiv d-flex flex-column align-items-center bg-branco preto rounded position-absolute z-1">
            {type && <UserOptions title={type} />}
            <Link className='preto text-decoration-none' to="/codes">
                <div className='userNavDivs p-2 d-flex justify-content-between align-items-center'>Códigos<i className="fa-solid fa-lock"></i></div>
            </Link>
            <Link className='preto text-decoration-none' to="/configurations">
                <div className='userNavDivs p-2 d-flex justify-content-between align-items-center'>Configurações<i className="fa-solid fa-gear"></i></div>
            </Link>
            <div
                className='userNavDivs p-2 d-flex justify-content-between align-items-center vermelho rounded-bottom'
                onClick={handleLogout}
                style={{ cursor: 'pointer' }}
            >
                Sair<i className="fa-solid fa-arrow-right-from-bracket"></i>
            </div>
        </div>
    );
}
