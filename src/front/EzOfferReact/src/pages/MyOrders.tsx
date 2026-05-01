import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

interface Pedido {
    id: number;
    produtoNome: string;
    valorTotal: number;
    valorAcordado: number;
    frete: number;
    distancia: number;
    status: 'PENDENTE' | 'PAGO' | 'TRANSITANDO' | 'CONCLUIDO';
    statusTexto: string;
    nomeVendedor: string;
    nomeComprador: string;
    tipoUsuario: 'COMPRADOR' | 'VENDEDOR';
}

function MyOrders() {
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [loading, setLoading] = useState(true);
    const [filtroStatus, setFiltroStatus] = useState<string>('TODOS');
    const [filtroTipo, setFiltroTipo] = useState<string>('TODOS');
    
    const usuarioId = Number(sessionStorage.getItem('id'));

    // CARREGAR PEDIDOS
    const carregarPedidos = async () => {
        try {
            setLoading(true);
            
            // Monta URL com filtros
            let url = `${API_URL}/api/pedidos/usuario/${usuarioId}`;
            if (filtroStatus !== 'TODOS') {
                url += `?status=${filtroStatus}`;
            }
            
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                setPedidos(data);
            }
        } catch (error) {
            console.error('Erro ao carregar pedidos:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (usuarioId) {
            carregarPedidos();
        }
    }, [usuarioId, filtroStatus]);

    // APLICAR FILTRO DE TIPO CLIENTE-SIDE
    const pedidosFiltrados = pedidos.filter(pedido => {
        if (filtroTipo === 'TODOS') return true;
        return pedido.tipoUsuario === filtroTipo;
    });

    // FORMATAR MOEDA
    const formatarMoeda = (valor: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);
    };

    // COR DO STATUS
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDENTE': return 'bg-warning text-dark';
            case 'PAGO': return 'bg-info text-dark';
            case 'TRANSITANDO': return 'bg-primary text-white';
            case 'CONCLUIDO': return 'bg-success text-white';
            default: return 'bg-secondary text-white';
        }
    };

    // ÍCONE DO STATUS
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'PENDENTE': return 'fa-clock';
            case 'PAGO': return 'fa-check-circle';
            case 'TRANSITANDO': return 'fa-truck-fast';
            case 'CONCLUIDO': return 'fa-box-check';
            default: return 'fa-question-circle';
        }
    };

    if (!usuarioId) {
        return (
            <main className="container my-5 text-center">
                <div className="alert alert-warning">
                    <i className="fa-solid fa-user-slash fa-2x mb-3"></i>
                    <h4>Faça login para ver seus pedidos</h4>
                    <Link to="/login" className="btn btn-primary mt-2">
                        Ir para login
                    </Link>
                </div>
            </main>
        );
    }

    if (loading) {
        return (
            <main className="container my-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Carregando...</span>
                </div>
                <p className="mt-3">Carregando seus pedidos...</p>
            </main>
        );
    }

    return (
        <main className="container my-4">
            {/* CABEÇALHO */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="verde mb-0">Meus Pedidos</h1>
                    <p className="text-muted">Acompanhe suas compras e vendas</p>
                </div>
            </div>

            {/* FILTROS */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Filtrar por status:</label>
                            <div className="btn-group w-100" role="group">
                                {['TODOS', 'PENDENTE', 'PAGO', 'TRANSITANDO', 'CONCLUIDO'].map(status => (
                                    <button
                                        key={status}
                                        type="button"
                                        className={`btn ${filtroStatus === status ? 'btn-primary' : 'btn-outline-primary'}`}
                                        onClick={() => setFiltroStatus(status)}
                                    >
                                        {status === 'TODOS' ? 'Todos' : 
                                        status === 'PENDENTE' ? 'Pendentes' :
                                        status === 'PAGO' ? 'Pagos' : 
                                        status === 'TRANSITANDO' ? 'Em entrega' : 'Concluídos'}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Filtrar por tipo:</label>
                            <div className="btn-group w-100" role="group">
                                {['TODOS', 'COMPRADOR', 'VENDEDOR'].map(tipo => (
                                    <button
                                        key={tipo}
                                        type="button"
                                        className={`btn ${filtroTipo === tipo ? 'btn-primary' : 'btn-outline-primary'}`}
                                        onClick={() => setFiltroTipo(tipo)}
                                    >
                                        {tipo === 'TODOS' ? 'Todos' : 
                                         tipo === 'COMPRADOR' ? 'Minhas Compras' : 'Minhas Vendas'}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* LISTA DE PEDIDOS */}
            {pedidosFiltrados.length === 0 ? (
                <div className="text-center py-5">
                    <i className="fa-solid fa-box-open fa-4x text-muted mb-3"></i>
                    <h4 className="text-muted">
                        {filtroStatus === 'TODOS' && filtroTipo === 'TODOS' 
                            ? 'Nenhum pedido encontrado'
                            : 'Nenhum pedido com esses filtros'}
                    </h4>
                    <p className="text-muted">
                        {filtroStatus === 'TODOS' && filtroTipo === 'TODOS'
                            ? 'Você ainda não fez nenhuma compra ou venda.'
                            : 'Tente ajustar os filtros acima.'}
                    </p>
                </div>
            ) : (
                <div className="row g-4">
                    {pedidosFiltrados.map(pedido => (
                        <div key={pedido.id} className="col-12">
                            <div className="card shadow-sm border-0 hover-shadow" style={{transition: '0.3s'}}>
                                <div className="card-body">
                                    <div className="row align-items-center">
                                        {/* ÍCONE E STATUS */}
                                        <div className="col-md-2 text-center">
                                            <div className={`rounded-circle p-3 ${getStatusColor(pedido.status)}`}>
                                                <i className={`fa-solid ${getStatusIcon(pedido.status)} fa-2x`}></i>
                                            </div>
                                            <span className="badge mt-2" style={{backgroundColor: getStatusColor(pedido.status)}}>
                                                {pedido.statusTexto}
                                            </span>
                                        </div>

                                        {/* INFORMAÇÕES DO PEDIDO */}
                                        <div className="col-md-6">
                                            <h5 className="card-title mb-1">{pedido.produtoNome}</h5>
                                            <p className="text-muted mb-2">
                                                <i className={`fa-solid ${pedido.tipoUsuario === 'COMPRADOR' ? 'fa-cart-shopping' : 'fa-store'} me-2`}></i>
                                                {pedido.tipoUsuario === 'COMPRADOR' ? 'Compra de' : 'Venda para'} 
                                                <strong className="ms-1">
                                                    {pedido.tipoUsuario === 'COMPRADOR' ? pedido.nomeVendedor : pedido.nomeComprador}
                                                </strong>
                                            </p>
                                            
                                            <div className="d-flex flex-wrap gap-3">
                                                <small className="text-muted">
                                                    <i className="fa-solid fa-truck me-1"></i>
                                                    Distância: {pedido.distancia?.toFixed(1) || '0.0'} km
                                                </small>
                                                <small className="text-muted">
                                                    <i className="fa-solid fa-box me-1"></i>
                                                    Pedido #{pedido.id}
                                                </small>
                                            </div>
                                        </div>

                                        {/* VALORES E AÇÕES */}
                                        <div className="col-md-4 text-end">
                                            <div className="mb-2">
                                                <h4 className="text-success mb-0">{formatarMoeda(pedido.valorTotal)}</h4>
                                                <small className="text-muted">
                                                    Produto: {formatarMoeda(pedido.valorAcordado)} + Frete: {formatarMoeda(pedido.frete)}
                                                </small>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* RESUMO */}
            {pedidosFiltrados.length > 0 && (
                <div className="card mt-4 border-0 bg-light">
                    <div className="card-body">
                        <div className="row text-center">
                            <div className="col-md-4">
                                <h5 className="text-muted">Total de pedidos</h5>
                                <h3>{pedidosFiltrados.length}</h3>
                            </div>
                            <div className="col-md-4">
                                <h5 className="text-muted">Valor total</h5>
                                <h3 className="text-success">
                                    {formatarMoeda(pedidosFiltrados.reduce((sum, p) => sum + p.valorTotal, 0))}
                                </h3>
                            </div>
                            <div className="col-md-4">
                                <h5 className="text-muted">Pedidos pendentes</h5>
                                <h3 className="text-warning">
                                    {pedidosFiltrados.filter(p => p.status === 'PENDENTE').length}
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

export default MyOrders;