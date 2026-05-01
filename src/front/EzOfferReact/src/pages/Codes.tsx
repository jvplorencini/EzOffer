import CodeDiv from "../components/CodeDiv"
import { useState, useEffect } from "react"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Codes(){
    const [pedidos, setPedidos] = useState([]);
    const [loading, setLoading] = useState(true);
    const tipoUsuario = sessionStorage.getItem("tipo");
    const userId = Number(sessionStorage.getItem("id"));

    useEffect(() => {
        const fetchPedidos = async () => {
            try {
                setLoading(true);
                
                // Usar endpoint que já retorna pedidos completos
                let url;
                if (tipoUsuario === "entregador") {
                    // Entregador: pedidos EM_TRANSITO dele
                    url = `${API_URL}/api/pedidos/entregador/${userId}/em-transito`;
                } else {
                    // Comprador/Vendedor: todos pedidos TRANSITANDO do usuário
                    url = `${API_URL}/api/pedidos/usuario/${userId}?status=TRANSITANDO`;
                }

                const response = await fetch(url);
                
                if (!response.ok) {
                    throw new Error('Erro ao buscar pedidos');
                }
                
                const data = await response.json();
                const pedidosData = data.content || data;
                
                console.log("Pedidos recebidos:", pedidosData);
                setPedidos(pedidosData);
            } catch (error) {
                console.error('Erro:', error);
                setPedidos([]);
            } finally {
                setLoading(false);
            }
        };

        if (userId && tipoUsuario) {
            fetchPedidos();
        }
    }, [userId, tipoUsuario]);

    if (loading) {
        return (
            <div className="my-3 d-flex flex-column align-items-center gap-5">
                <h1 className="verde">Códigos de Verificação</h1>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Carregando...</span>
                </div>
                <p>Carregando...</p>
            </div>
        );
    }

    if (pedidos.length === 0) {
        return (
            <div className="my-3 d-flex flex-column align-items-center gap-5">
                <h1 className="verde">Códigos de Verificação</h1>
                <div className="text-center py-5">
                    <i className="fa-solid fa-key fa-4x text-muted mb-3"></i>
                    <h4 className="text-muted">
                        Nenhum pedido em entrega
                    </h4>
                </div>
            </div>
        );
    }

    return(
        <div className="my-3 d-flex flex-column align-items-center gap-5">
            <h1 className="verde">Códigos de Verificação</h1>
            
            {pedidos.map((pedido: any) => {
                // DEBUG: ver estrutura do pedido
                console.log(`Pedido ${pedido.id}:`, {
                    temCodEntregador: !!pedido.codEntregador,
                    temCodComprador: !!pedido.codComprador,
                    temVendedor: !!pedido.vendedor,
                    temComprador: !!pedido.comprador,
                    pedidoCompleto: pedido
                });
                
                // DETERMINAR PAPEL DO USUÁRIO
                let papelNoPedido, codSeu, codConfirma;
                
                if (tipoUsuario === "entregador") {
                    // ENTREGADOR
                    papelNoPedido = "entregador";
                    codSeu = pedido.codEntregador;
                    codConfirma = pedido.codComprador;
                } 
                else {
                    // USUÁRIO NORMAL (comprador ou vendedor)
                    const isVendedor = pedido.vendedor?.id === userId || 
                                      pedido.vendedorId === userId ||
                                      (pedido.tipoUsuario && pedido.tipoUsuario === "VENDEDOR");
                    
                    if (isVendedor) {
                        // VENDEDOR
                        papelNoPedido = "vendedor";
                        codSeu = undefined;
                        codConfirma = pedido.codEntregador;
                    } else {
                        // COMPRADOR
                        papelNoPedido = "comprador";
                        codSeu = pedido.codComprador;
                        codConfirma = undefined;
                    }
                }
                
                return (
                    <CodeDiv 
                        key={pedido.id}
                        titulo={`Pedido #${pedido.id}`}
                        codSeu={codSeu}
                        codConfirma={codConfirma}
                        idProduto={pedido.id}
                        tipoUsuario={papelNoPedido}
                    />
                );
            })}
        </div>
    )
}