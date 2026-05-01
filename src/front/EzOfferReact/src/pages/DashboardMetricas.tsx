import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface Metricas {
    clientesPorCidade: Array<{ cidade: string; quantidade: number; percentual: number }>;
    entregadoresPorVeiculo: Array<{ tipoVeiculo: string; quantidade: number; percentual: number }>;
    vendasPorCategoria: Array<{ categoria: string; quantidade: number; percentual: number }>;
    ticketMedioEntrega: number;
    mediaEntregasPorEntregador: number;
    totalClientes: number;
    totalEntregadores: number;
    totalVendas: number;
    totalEntregas: number;
}

export default function DashboardMetricas() {
    const [metricas, setMetricas] = useState<Metricas | null>(null);
    const [loading, setLoading] = useState(true);
    const [periodo, setPeriodo] = useState('TODOS'); // TODOS, ULTIMO_MES, ULTIMA_SEMANA

    useEffect(() => {
        carregarMetricas();
    }, [periodo]);

    const carregarMetricas = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/api/dashboard/metricas?periodo=${periodo}`);
            
            if (response.ok) {
                const data = await response.json();
                setMetricas(data);
            } else {
                console.error('Erro ao carregar métricas');
            }
        } catch (error) {
            console.error('Erro:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatarPercentual = (valor: number) => {
        return `${valor.toFixed(1)}%`;
    };

    const formatarMoeda = (valor: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);
    };

    if (loading) {
        return (
            <main className="container my-5">
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Carregando...</span>
                    </div>
                    <p className="mt-3">Carregando métricas...</p>
                </div>
            </main>
        );
    }

    if (!metricas) {
        return (
            <main className="container my-5">
                <div className="alert alert-danger">
                    Erro ao carregar métricas. Tente novamente.
                </div>
            </main>
        );
    }

    return (
        <main className="container my-5">
            {/* CABEÇALHO */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="verde">Dashboard de Métricas</h1>
                    <p className="text-muted">Indicadores de desempenho da plataforma</p>
                </div>
                
                <div className="btn-group">
                    <button 
                        className={`btn ${periodo === 'TODOS' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setPeriodo('TODOS')}
                    >
                        Todos
                    </button>
                    <button 
                        className={`btn ${periodo === 'ULTIMO_MES' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setPeriodo('ULTIMO_MES')}
                    >
                        Último mês
                    </button>
                    <button 
                        className={`btn ${periodo === 'ULTIMA_SEMANA' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setPeriodo('ULTIMA_SEMANA')}
                    >
                        Última semana
                    </button>
                </div>
            </div>

            {/* CARDS DE RESUMO */}
            <div className="row mb-5">
                <div className="col-md-3 col-6 mb-3">
                    <div className="card border-primary h-100">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Total de Clientes</h6>
                            <h2 className="text-primary">{metricas.totalClientes}</h2>
                        </div>
                    </div>
                </div>
                
                <div className="col-md-3 col-6 mb-3">
                    <div className="card border-success h-100">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Total de Entregadores</h6>
                            <h2 className="text-success">{metricas.totalEntregadores}</h2>
                        </div>
                    </div>
                </div>
                
                <div className="col-md-3 col-6 mb-3">
                    <div className="card border-warning h-100">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Total de Vendas</h6>
                            <h2 className="text-warning">{metricas.totalVendas}</h2>
                        </div>
                    </div>
                </div>
                
                <div className="col-md-3 col-6 mb-3">
                    <div className="card border-info h-100">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Total de Entregas</h6>
                            <h2 className="text-info">{metricas.totalEntregas}</h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* MÉTRICAS PRINCIPAIS */}
            <div className="row">
                {/* 1. CLIENTES POR CIDADE */}
                <div className="col-lg-6 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">
                                <i className="fa-solid fa-city text-primary me-2"></i>
                                Clientes por Cidade
                            </h5>
                            <small className="text-muted">Direcionar campanhas de marketing</small>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table table-sm">
                                    <thead>
                                        <tr>
                                            <th>Cidade</th>
                                            <th className="text-end">Clientes</th>
                                            <th className="text-end">Percentual</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {metricas.clientesPorCidade.map((item, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <div 
                                                            className="rounded-circle me-2"
                                                            style={{
                                                                width: '10px',
                                                                height: '10px',
                                                                backgroundColor: index === 0 ? '#007bff' : 
                                                                               index === 1 ? '#28a745' : 
                                                                               index === 2 ? '#ffc107' : '#6c757d'
                                                            }}
                                                        ></div>
                                                        {item.cidade || 'Não informada'}
                                                    </div>
                                                </td>
                                                <td className="text-end">{item.quantidade}</td>
                                                <td className="text-end">
                                                    <span className="badge bg-primary">
                                                        {formatarPercentual(item.percentual)}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-3">
                                <small className="text-muted">
                                    <strong>Fonte:</strong> Tabela Usuario | 
                                    <strong> Fórmula:</strong> (Clientes da cidade / Total clientes) × 100
                                </small>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. ENTREGADORES POR VEÍCULO */}
                <div className="col-lg-6 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">
                                <i className="fa-solid fa-truck text-success me-2"></i>
                                Entregadores por Tipo de Veículo
                            </h5>
                            <small className="text-muted">Atrair mais entregadores para tipos com menor participação</small>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table table-sm">
                                    <thead>
                                        <tr>
                                            <th>Tipo de Veículo</th>
                                            <th className="text-end">Entregadores</th>
                                            <th className="text-end">Percentual</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {metricas.entregadoresPorVeiculo.map((item, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <i className={`fa-solid ${item.tipoVeiculo === 'MOTO' ? 'fa-motorcycle' : 
                                                                        item.tipoVeiculo === 'CARRO' ? 'fa-car' : 
                                                                        'fa-bicycle'} me-2`}></i>
                                                        {item.tipoVeiculo}
                                                    </div>
                                                </td>
                                                <td className="text-end">{item.quantidade}</td>
                                                <td className="text-end">
                                                    <span className={`badge ${item.percentual < 20 ? 'bg-danger' : 'bg-success'}`}>
                                                        {formatarPercentual(item.percentual)}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-3">
                                <small className="text-muted">
                                    <strong>Fonte:</strong> Tabela Entregador | 
                                    <strong> Fórmula:</strong> (Entregadores do tipo / Total entregadores) × 100
                                </small>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. VENDAS POR CATEGORIA */}
                <div className="col-lg-6 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">
                                <i className="fa-solid fa-tags text-warning me-2"></i>
                                Vendas por Categoria
                            </h5>
                            <small className="text-muted">Identificar categorias menos populares para direcionar marketing</small>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table table-sm">
                                    <thead>
                                        <tr>
                                            <th>Categoria</th>
                                            <th className="text-end">Vendas</th>
                                            <th className="text-end">Percentual</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {metricas.vendasPorCategoria.map((item, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <div 
                                                            className="rounded-circle me-2"
                                                            style={{
                                                                width: '10px',
                                                                height: '10px',
                                                                backgroundColor: index === 0 ? '#007bff' : 
                                                                               index === 1 ? '#28a745' : 
                                                                               index === 2 ? '#ffc107' : '#6c757d'
                                                            }}
                                                        ></div>
                                                        {item.categoria}
                                                    </div>
                                                </td>
                                                <td className="text-end">{item.quantidade}</td>
                                                <td className="text-end">
                                                    <span className={`badge ${item.percentual < 10 ? 'bg-warning' : 'bg-info'}`}>
                                                        {formatarPercentual(item.percentual)}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-3">
                                <small className="text-muted">
                                    <strong>Fonte:</strong> Tabela Produto | 
                                    <strong> Fórmula:</strong> (Vendas da categoria / Total vendas) × 100
                                </small>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. INDICADORES FINANCEIROS */}
                <div className="col-lg-6 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">
                                <i className="fa-solid fa-chart-line text-info me-2"></i>
                                Indicadores de Performance
                            </h5>
                            <small className="text-muted">Métricas de rentabilidade e eficiência</small>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <div className="border rounded p-3 h-100">
                                        <h6 className="text-muted">Ticket Médio por Entrega</h6>
                                        <h3 className="text-success">{formatarMoeda(metricas.ticketMedioEntrega)}</h3>
                                        <small className="text-muted">
                                            <strong>Fonte:</strong> Tabela Pedido<br/>
                                            <strong>Fórmula:</strong> Soma dos fretes / Total entregas
                                        </small>
                                    </div>
                                </div>
                                
                                <div className="col-md-6 mb-3">
                                    <div className="border rounded p-3 h-100">
                                        <h6 className="text-muted">Média de Entregas por Entregador</h6>
                                        <h3 className="text-primary">{metricas.mediaEntregasPorEntregador.toFixed(1)}</h3>
                                        <small className="text-muted">
                                            <strong>Fonte:</strong> Tabela Pedido e Entregador<br/>
                                            <strong>Fórmula:</strong> Total entregas / Total entregadores
                                        </small>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="mt-4">
                                <h6>Interpretação dos resultados:</h6>
                                <ul className="small text-muted">
                                    <li><strong>Ticket médio alto</strong> indica entregas mais rentáveis</li>
                                    <li><strong>Média de entregas baixa</strong> pode indicar necessidade de mais rotas ou entregadores</li>
                                    <li><strong>Categorias com baixa participação</strong> precisam de campanhas específicas</li>
                                    <li><strong>Tipos de veículo menos usados</strong> podem receber incentivos</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTÃO PARA ATUALIZAR */}
            <div className="text-center mt-4">
                <button 
                    className="btn btn-primary"
                    onClick={carregarMetricas}
                    disabled={loading}
                >
                    <i className="fa-solid fa-refresh me-2"></i>
                    Atualizar Métricas
                </button>
                <small className="d-block text-muted mt-2">
                    Última atualização: {new Date().toLocaleString('pt-BR')}
                </small>
            </div>
        </main>
    );
}