import { useState } from "react"
import ButtonGreen from "./ButtonGreen";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

type Props = {
    titulo: string;
    codSeu?: number;
    codConfirma?: number;
    idProduto: number;
    tipoUsuario: string;
}

export default function CodeDiv({titulo, codSeu, codConfirma, idProduto, tipoUsuario}: Props){
    const [toggle, setToggle] = useState(false);
    const [codigoDigitado, setCodigoDigitado] = useState("");
    const [processando, setProcessando] = useState(false);
    
    const handleConfirmar = async () => {
        if (!codigoDigitado) {
            alert("Digite o código!");
            return;
        }

        // Converter para número e comparar
        const codigoDigitadoNum = parseInt(codigoDigitado);
        if (codigoDigitadoNum !== codConfirma) {
            alert("❌ Código incorreto!");
            return;
        }

        setProcessando(true);

        try {
            if (tipoUsuario === "entregador") {
                // ENTREGADOR: conclui entrega
                const response = await fetch(`${API_URL}/api/pedidos/${idProduto}/concluir`, {
                    method: 'PUT',
                });
                
                if (response.ok) {
                    alert("✅ Entrega concluída!");
                    setTimeout(() => window.location.reload(), 1500);
                } else {
                    const error = await response.text();
                    alert(`Erro: ${error}`);
                }
            } else if (tipoUsuario === "vendedor") {
                // VENDEDOR: apenas confirma código
                alert("✅ Código confirmado! Entregue o produto.");
            } else {
                // COMPRADOR: não deveria chegar aqui
                alert("Código verificado!");
            }
        } catch (error) {
            console.error('Erro:', error);
            alert("Erro de conexão");
        } finally {
            setProcessando(false);
        }
    };

    return(
        <div className="card shadow-sm mb-3" style={{width: "100%", maxWidth: "500px"}}>
            <div 
                className="card-header bg-white d-flex justify-content-between align-items-center"
                style={{cursor: "pointer"}}
                onClick={() => setToggle(!toggle)}
            >
                <h5 className="mb-0">{titulo}</h5>
                <i className={`fa-solid ${toggle ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
            </div>
            
            {toggle && (
                <div className="card-body">
                    {/* SEU CÓDIGO (se tiver) */}
                    {codSeu !== undefined && (
                        <div className="text-center mb-4">
                            <h6 className="text-muted">
                                {tipoUsuario === "comprador" ? 'Seu código:' :
                                 tipoUsuario === "entregador" ? 'Código para o vendedor:' : ''}
                            </h6>
                            <div className="border rounded p-3 bg-light">
                                <h2 className="text-primary m-0">{codSeu}</h2>
                            </div>
                            <small className="text-muted">
                                {tipoUsuario === "comprador" ? 'Mostre ao entregador' :
                                 'Mostre ao vendedor'}
                            </small>
                        </div>
                    )}
                    
                    {/* CONFIRMAR CÓDIGO (VENDEDOR ou ENTREGADOR) */}
                    {codConfirma !== undefined && (
                        <div className="text-center">
                            <h6 className="text-muted mb-3">
                                {tipoUsuario === "vendedor" 
                                    ? 'Digite o código do entregador:'
                                    : 'Digite o código do comprador:'}
                            </h6>
                            
                            <input 
                                className="form-control form-control-lg text-center mb-3" 
                                type="number"
                                placeholder="Ex: 1234"
                                value={codigoDigitado}
                                onChange={(e) => setCodigoDigitado(e.target.value.replace(/\D/g, ''))}
                                disabled={processando}
                            />
                            
                            <ButtonGreen 
                                onClick={handleConfirmar} 
                                texto={
                                    processando ? "Verificando..." :
                                    tipoUsuario === "vendedor" ? "Confirmar Entregador" :
                                    "Concluir Entrega"
                                } 
                                width="100%"
                                disabled={processando || !codigoDigitado}
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}