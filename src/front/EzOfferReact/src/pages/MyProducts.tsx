import { useEffect, useState } from "react";
import "../styles/myproducts.css";

function StatCard({ title, value, icon }) {
  return (
    <div className="cardMyProducts d-flex align-items-center justify-content-between">
      <div>
        <p>{title}</p>
        <p className="valorEstatisticasMyProducts verde">{value}</p>
      </div>
      <div className="iconeMyProducts">
        <i className={`fa-solid ${icon}`}></i>
      </div>
    </div>
  );
}

// Componente de Paginação para MyProducts
function MyProductsPagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(0, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages - 1, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(0, endPage - maxVisiblePages + 1);
    }

    // Botão primeira página
    if (startPage > 0) {
      pages.push(
        <button
          key={0}
          className={`pagination-btn ${currentPage === 0 ? 'active' : ''}`}
          onClick={() => onPageChange(0)}
        >
          1
        </button>
      );
      if (startPage > 1) {
        pages.push(<span key="start-ellipsis" className="pagination-ellipsis">...</span>);
      }
    }

    // Páginas visíveis
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
          onClick={() => onPageChange(i)}
        >
          {i + 1}
        </button>
      );
    }

    // Botão última página
    if (endPage < totalPages - 1) {
      if (endPage < totalPages - 2) {
        pages.push(<span key="end-ellipsis" className="pagination-ellipsis">...</span>);
      }
      pages.push(
        <button
          key={totalPages - 1}
          className={`pagination-btn ${currentPage === totalPages - 1 ? 'active' : ''}`}
          onClick={() => onPageChange(totalPages - 1)}
        >
          {totalPages}
        </button>
      );
    }

    return pages;
  };

  return (
    <div className="myproducts-pagination">
      <button
        className="pagination-arrow"
        disabled={currentPage === 0}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ‹
      </button>
      
      {renderPageNumbers()}
      
      <button
        className="pagination-arrow"
        disabled={currentPage === totalPages - 1}
        onClick={() => onPageChange(currentPage + 1)}
      >
        ›
      </button>
    </div>
  );
}

export default function MyProducts() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activePopupId, setActivePopupId] = useState(null);
  
  // Estados para paginação
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [pedidos, setPedidos] = useState([]);
  const pageSize = 8; // Número de produtos por página

  const id = sessionStorage.getItem("id");
  const API_URL = import.meta.env.VITE_API_URL;

    const carregarPedidos = async () => {
      try {
          setLoading(true);
          
          // Monta URL com filtros
          let url = `${API_URL}/api/pedidos/usuario/${id}?status=TRANSITANDO`;
          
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

  const fetchProdutos = async (page = 0) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/compradores/${id}/produtos?page=${page}&size=${pageSize}`);

      if (!res.ok) throw new Error("Erro ao buscar produtos");

      const data = await res.json();
      setProdutos(data.content || []);
      setTotalPages(data.totalPages || 1);
      setTotalElements(data.totalElements || 0);
      setError(null);
    } catch (err) {
      console.error("Erro ao carregar produtos:", err);
      setError("Não foi possível carregar os produtos. Tente novamente.");
      setProdutos([]);
      setTotalPages(1);
      setTotalElements(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProdutos(currentPage);
    carregarPedidos();
  }, [currentPage]);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    setActivePopupId(null); // Fecha popups abertos ao mudar de página
    // Rolagem suave para o topo da seção de produtos
    document.querySelector('section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const confirmar = window.confirm("Tem certeza que deseja excluir este produto?");
    if (!confirmar) return;

    try {
      const res = await fetch(`${API_URL}/api/produtos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erro ao deletar produto");

      // Recarrega os produtos mantendo a página atual
      // Se era o último produto da página, volta uma página
      if (produtos.length === 1 && currentPage > 0) {
        setCurrentPage(currentPage - 1);
      } else {
        fetchProdutos(currentPage);
      }
      setActivePopupId(null);
    } catch (err) {
      console.error("Erro ao deletar produto:", err);
      alert("Erro ao deletar produto. Tente novamente.");
    }
  };

  // Calcular estatísticas baseadas em TODOS os produtos (não apenas da página atual)
  // Nota: Como a API retorna apenas os produtos da página atual, 
  // as estatísticas serão calculadas apenas com os produtos visíveis
  const totalProdutos = totalElements; // Usar totalElements para o total real
  const entregasPendentes = produtos.filter((p) => !p.id_comprador).length;
  const retornoEsperado = produtos.reduce((acc, p) => acc + (p.preco || 0), 0);

  if (loading) return <p className="text-center mt-5">Carregando produtos...</p>;
  if (error) return <p className="text-center text-danger mt-5">{error}</p>;

  return (
    <main className="mainMyProducts d-flex justify-content-center my-4">
      <div className="subdivMyProducts d-flex flex-column justify-content-around">

        <header>
          <h3 className="tituloMyProducts verde">Painel de Vendas</h3>
          <p>Veja seus produtos</p>
        </header>

        <section className="d-flex justify-content-between flex-wrap gap-3 my-4">
          <StatCard 
            title="Total de produtos" 
            value={totalProdutos} 
            icon="fa-box-open" 
          />
          <StatCard 
            title="Entregas pendentes" 
            value={pedidos.length} 
            icon="fa-truck-fast" 
          />
          <StatCard
            title="Retorno Esperado"
            value={`R$ ${retornoEsperado.toFixed(2)}`}
            icon="fa-money-bills"
          />
        </section>

        <section>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Seus Produtos</h3>
            {totalPages > 1 && (
              <small className="text-muted">
                Página {currentPage + 1} de {totalPages} • {totalElements} produtos no total
              </small>
            )}
          </div>

          {produtos.length === 0 && currentPage === 0 ? (
            <div
              className="plusMyProducts my-5"
              role="button"
              onClick={() => (window.location.href = "http://localhost:5173/addProduct")}
            >
              <i className="fa-solid fa-plus"></i>
            </div>
          ) : (
            <>
              <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4 mt-3">
                {produtos.map((produto) => (
                  <div key={produto.id} className="cardProdutoMyProducts me-5">
  
  {/* Badge de status */}
  <div className={`status-badge ${produto.estahAtivo ? 'status-ativo' : 'status-inativo'}`}>
    {produto.estahAtivo ? 'Ativo' : 'Inativo'}
  </div>

  {/* Botão de menu */}
  <div
    className="divIconePontos"
    onClick={(e) => {
      e.stopPropagation();
      setActivePopupId(activePopupId === produto.id ? null : produto.id);
    }}
  >
    <i className="fa-solid fa-ellipsis"></i>
  </div>

  {/* Popup */}
  {activePopupId === produto.id && (
    <div className="popup-container">
      <div 
        className="popup-item editar"
        onClick={() => {
          window.location.href = `http://localhost:5173/editproduct?id=${produto.id}`;
        }}
      >
        <i className="fa-solid fa-pen"></i>
        Editar
      </div>
      <div 
        className="popup-item excluir"
        onClick={() => handleDelete(produto.id)}
      >
        <i className="fa-solid fa-trash"></i>
        Excluir
      </div>
    </div>
  )}

  {/* Imagem com fallback estilo homepage */}
  <div 
    className="d-flex align-items-center justify-content-center mb-3"
    style={{ 
      height: "160px", 
      overflow: "hidden",
      backgroundColor: "#f8f9fa",
      borderRadius: "8px",
      position: "relative"
    }}
  >
    <img 
      src={`http://localhost:8080/uploads/${produto.id}_1.png?t=${new Date().getTime()}`} 
      alt={produto.nome}
      className="imgProdutoMyProducts"
      style={{ 
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transition: "transform 0.3s ease",
        maxWidth: "100%"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.style.display = 'none';
        target.parentElement!.innerHTML = `
          <div class="d-flex align-items-center justify-content-center h-100 text-muted">
            <i class="fa-solid fa-image fa-2x"></i>
          </div>
        `;
      }}
    />
  </div>

  <p className="nomeProdutoMyProducts">{produto.nome}</p>
  <p className="valorMyProducts">
    R$ {produto.preco ? produto.preco.toFixed(2) : "0.00"}
  </p>
  
  {/* Categoria */}
  <div className="categoria-produto">
    <span className="badge-categoria">{produto.categoria || 'Sem categoria'}</span>
  </div>
</div>
                ))}

                {/* Botão de adicionar produto - sempre visível se houver espaço */}
                {produtos.length < pageSize && (
                  <div
                    className="plusMyProducts"
                    role="button"
                    onClick={() => (window.location.href = "http://localhost:5173/addProduct")}
                  >
                    <i className="fa-solid fa-plus"></i>
                  </div>
                )}
              </div>

              {/* Paginação */}
              <MyProductsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </section>
      </div>
    </main>
  );
}