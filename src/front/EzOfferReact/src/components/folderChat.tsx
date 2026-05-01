import { useState } from "react";

type Props = {
    titulo: string;
}

export default function folderchat({titulo} : Props){
    const [toggle, setToggle] = useState(false);

    return(
        <div className="d-flex flex-column">
            <div className="d-flex align-items-center" onClick={() => setToggle(!toggle)}>
                <i style={{fontSize: "25px", cursor: "pointer"}}className={`me-2 fa-solid fa-${toggle ? "folder-open" : "folder"}`}></i><h3 className="mb-0">{titulo}</h3>
            </div>
            {toggle ?
                <ul>
                    <div className="d-flex align-items-center">
                        <i style={{fontSize: "20px"}} className="fa-solid fa-circle-user"></i><p className="mb-0 ms-2">Usuario 1 Iphone</p>
                    </div>
                    <div className="d-flex align-items-center">
                        <i style={{fontSize: "20px"}} className="fa-solid fa-circle-user"></i><p className="mb-0 ms-2">Usuario 2 Iphone</p>
                    </div>
                    <div className="d-flex align-items-center">
                        <i style={{fontSize: "20px"}} className="fa-solid fa-circle-user"></i><p className="mb-0 ms-2">Usuario 3 Iphone</p>
                    </div>
                </ul>
                :
                ""
            }
        </div>
    )
}