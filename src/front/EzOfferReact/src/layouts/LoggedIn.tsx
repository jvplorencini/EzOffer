import { useEffect, useRef, useState } from 'react';
import '../styles/loggedin.css';
import UserMenu from './UserMenu';
import Notification from './Notifications';

export default function LoggedIn() {
    const [isUserOpen, setIsUserOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);

    const userMenuRef = useRef<HTMLDivElement | null>(null);
    const notifRef = useRef<HTMLDivElement | null>(null);

    function toggleUser(event: React.MouseEvent) {
        event.stopPropagation(); // impede que o clique no ícone feche o menu
        setIsUserOpen(prev => !prev);
        setIsNotifOpen(false);
    }

    function toggleNotif(event: React.MouseEvent) {
        event.stopPropagation();
        setIsNotifOpen(prev => !prev);
        setIsUserOpen(false);
    }

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            const target = event.target as Node;

            // Fecha se clicou fora de ambos os menus
            if (
                (isUserOpen || isNotifOpen) &&
                !userMenuRef.current?.contains(target) &&
                !notifRef.current?.contains(target)
            ) {
                setIsUserOpen(false);
                setIsNotifOpen(false);
            }
        }

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isUserOpen, isNotifOpen]);

    return (
        <div id="logged" className="d-flex justify-content-around loggedInDiv align-items-center">
            <i className="fa-solid fa-circle-user loggedInUser verde cursor-pointer ms-5" onClick={toggleUser}></i>
			<div ref={userMenuRef}>
				{isUserOpen && (
					<UserMenu />
				)}
			</div>
        </div>
    );
}
