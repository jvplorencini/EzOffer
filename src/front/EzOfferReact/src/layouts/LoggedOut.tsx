import { Link } from "react-router-dom";

export default function LoggedOut(){
    return (
        <div className="d-flex justify-content-around align-items-center" style={{width: "170px"}}>
            <Link to="/login" className='text-decoration-none branco'>Entrar</Link>
            <button className="bg-verde rounded p-2"><Link to="/chooseUser" className='text-decoration-none branco'>Cadastrar</Link></button>
        </div>
    );
}