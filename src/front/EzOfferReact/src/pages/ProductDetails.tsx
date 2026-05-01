import { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";

interface Vendedor {
    id: number;
    nomeCompleto: string;
}

interface Produto {
    id: number;
    nome: string;
    preco: number;
    descricao: string;
    peso: number;
    altura: number;
    largura: number;
    espessura: number;
    id_comprador: number;
    vendedor: Vendedor;
}

const API_URL = import.meta.env.VITE_API_URL;

export default function ProductDetails() {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');
    const navigate = useNavigate();
    const [produto, setProduto] = useState<Produto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [imagemPrincipal, setImagemPrincipal] = useState<string | null>(null);
    const [nomeVendedor, setNomeVendedor] = useState<string>("Carregando...");
    const [criandoChat, setCriandoChat] = useState(false);
    const [vendedorId, setVendedorId] = useState<number | null>(null);

    useEffect(() => {
        if (!id) return;

        const fetchProduto = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${API_URL}/api/produtos/${id}`);
                if (!response.ok) {
                    throw new Error('Produto não encontrado');
                }
                const data = await response.json();
                setProduto(data);
                setVendedorId(data.id_comprador || data.vendedor?.id);

                await buscarVendedor(data.id_comprador || data.vendedor?.id);
                await carregarImagemPrincipal(data.id);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Ocorreu um erro');
            } finally {
                setLoading(false);
            }
        };

        fetchProduto();
    }, [id]);

    const buscarVendedor = async (vendedorId: number) => {
        if (!vendedorId) {
            setNomeVendedor("Vendedor não informado");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/compradores/${vendedorId}`);
            if (response.ok) {
                const vendedorData = await response.json();
                setNomeVendedor(vendedorData.usuario.nomeCompleto || "Vendedor");
            } else {
                setNomeVendedor("Vendedor não encontrado");
            }
        } catch (error) {
            console.error("Erro ao buscar vendedor:", error);
            setNomeVendedor("Erro ao carregar vendedor");
        }
    };

    const carregarImagemPrincipal = async (productId: number) => {
        const imgUrl = `http://localhost:8080/uploads/${productId}_1.png?t=${new Date().getTime()}`;
        
        try {
            const response = await fetch(imgUrl);
            if (response.ok) {
                setImagemPrincipal(imgUrl);
            } else {
                setImagemPrincipal(null);
            }
        } catch {
            setImagemPrincipal(null);
        }
    };

    // ✅ Função para criar o pedido e redirecionar
    const handleComprar = async () => {
        if (!produto || !vendedorId) return alert("Erro: dados do produto ou vendedor ausentes.");

        try {
            // leitura robusta do usuário no sessionStorage
            let compradorCorrente: any = null;
            const stored = sessionStorage.getItem("usuarioCorrente");
            if (stored) {
                try { compradorCorrente = JSON.parse(stored); }
                catch { compradorCorrente = { id: stored }; }
            } else {
                const id = sessionStorage.getItem("id");
                const tipo = sessionStorage.getItem("tipo");
                if (id) compradorCorrente = { id: Number(id), tipo };
            }

            if (!compradorCorrente?.id) {
                alert("Você precisa estar logado para comprar.");
                return;
            }

            // Corpo conforme PedidoController.PedidoRequest
            const novoPedidoRequest = {
                idComprador: Number(compradorCorrente.id),
                idVendedor: Number(vendedorId),
                idProduto: Number(produto.id),
                valorAcordado: Number(produto.preco)
            };

            const response = await fetch(`${API_URL}/api/pedidos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novoPedidoRequest)
            });

            const text = await response.text();
            console.log('Criação pedido resposta:', response.status, text);

            if (!response.ok) throw new Error(text || "Erro ao criar pedido.");

            const pedido = JSON.parse(text);
            navigate(`/payment/${pedido.id}`);
        } catch (error) {
            console.error("Erro ao criar pedido:", error);
            alert("Não foi possível criar o pedido. Veja console para detalhes.");
        }
    };

    // 🔥 FUNÇÃO SIMPLES PARA CRIAR CHAT
    const criarChat = async () => {
        if (!produto) return;

        try {
            setCriandoChat(true);
            
            const compradorId = Number(sessionStorage.getItem("id"));
            const vendedorId = produto.id_comprador;
            const produtoId = produto.id;

            // Verificar se está logado
            if (!compradorId) {
                alert("Você precisa estar logado para iniciar uma conversa!");
                navigate("/login");
                return;
            }

            // Criar chat usando a nova rota
            const response = await fetch(
                `${API_URL}/api/chat/iniciar?compradorId=${compradorId}&vendedorId=${vendedorId}&produtoId=${produtoId}`,
                {
                    method: 'POST'
                }
            );

            if (response.ok) {
                const chatId = await response.json();
                // Redirecionar para o chat com o ID retornado
                navigate(`/chat?chatId=${chatId}`);
            } else {
                alert("Erro ao iniciar conversa. Tente novamente.");
            }
        } catch (error) {
            console.error("Erro:", error);
            alert("Erro ao iniciar conversa.");
        } finally {
            setCriandoChat(false);
        }
    };

    if (loading) {
        return <main className="container my-5 text-center"><h4>Carregando...</h4></main>;
    }

    if (error) {
        return <main className="container my-5 text-center"><h4 className="text-danger">{error}</h4></main>;
    }

    if (!produto) {
        return <main className="container my-5 text-center"><h4>Nenhum produto para exibir.</h4></main>;
    }

    return (
        <main className="container my-5">
            <div className="row">
                <div className="col-lg-7 mb-4">
                    <div 
                        className="bg-light d-flex align-items-center justify-content-center" 
                        style={{ 
                            height: '400px', 
                            borderRadius: '12px',
                            overflow: 'hidden',
                            backgroundColor: '#f8f9fa'
                        }}
                    >
                        {imagemPrincipal ? (
                            <img 
                                src={imagemPrincipal} 
                                alt={produto.nome}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover'
                                }}
                            />
                        ) : (
                            <div className="text-muted">
                                <i className="fa-solid fa-image fa-3x mb-3"></i>
                                <p>Imagem não disponível</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="col-lg-5">
                    <h3>{produto.nome}</h3>
                    <h4 className="mb-3">Preço: <span className="text-primary">R$ {produto.preco.toFixed(2)}</span></h4>
                    <div className="d-flex align-items-center mb-3">
                        <div className="rounded-circle bg-success d-flex justify-content-center align-items-center" style={{ width: '40px', height: '40px' }}>
                            <i className="fa-solid fa-user text-white"></i>
                        </div>
                        <span className="ms-2 fw-bold">{nomeVendedor}</span>
                    </div>
                    <div className="d-grid gap-2 mb-3">
                        {/* 🔥 BOTÃO ATUALIZADO PARA CRIAR CHAT */}
                        <button 
                            className="btn btn-outline-success" 
                            onClick={criarChat}
                            disabled={criandoChat}
                        >
                            <i className="fa-regular fa-comment-dots me-2"></i>
                            {criandoChat ? "Criando chat..." : "Fale com o vendedor"}
                        </button>
                        <button className="btn btn-success" onClick={handleComprar}>
                            Comprar
                        </button>
                    </div>
                    <div className="border rounded p-3">
                        <h6 className="mb-2">Informações de entrega</h6>
                        <ul className="list-unstyled mb-0">
                            <li><i className="fa-solid fa-shield-halved me-2"></i>Venda com segurança</li>
                            <li><i className="fa-solid fa-truck-fast me-2"></i>Entregas rápidas</li>
                            <li><i className="fa-solid fa-headset me-2"></i>Suporte 24/7</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="row mt-5">
                <div className="col-12">
                    <ul className="nav nav-tabs mb-3" id="productTab" role="tablist">
                        <li className="nav-item" role="presentation">
                            <button className="nav-link active" id="desc-tab" data-bs-toggle="tab" data-bs-target="#desc" type="button" role="tab">Descrição</button>
                        </li>
                        <li className="nav-item" role="presentation">
                            <button className="nav-link" id="spec-tab" data-bs-toggle="tab" data-bs-target="#spec" type="button" role="tab">Especificações</button>
                        </li>
                    </ul>
                    <div className="tab-content" id="productTabContent">
                        <div className="tab-pane fade show active" id="desc" role="tabpanel">
                            <p>{produto.descricao}</p>
                        </div>
                        <div className="tab-pane fade" id="spec" role="tabpanel">
                            <ul className="list-unstyled">
                                {produto.peso && <li><strong>Peso:</strong> {produto.peso} kg</li>}
                                {produto.altura && <li><strong>Altura:</strong> {produto.altura} cm</li>}
                                {produto.largura && <li><strong>Largura:</strong> {produto.largura} cm</li>}
                                {produto.espessura && <li><strong>Espessura:</strong> {produto.espessura} cm</li>}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
