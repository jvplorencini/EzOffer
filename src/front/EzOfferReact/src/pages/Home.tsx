import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";

export default function Home() {
  const id = sessionStorage.getItem("id");
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const usuarioLogadoIdRaw = sessionStorage.getItem("id");
  const usuarioLogadoId = usuarioLogadoIdRaw ? parseInt(usuarioLogadoIdRaw) : null;
  
  const categories = [
    { value: "ELETRONICO", label: "Eletrônicos", icon: "fa-laptop" },
    { value: "MOVEIS", label: "Móveis", icon: "fa-couch" },
    { value: "ROUPAS", label: "Roupas", icon: "fa-shirt" },
    { value: "OUTROS", label: "Outros", icon: "fa-box" }
  ];

  useEffect(() => {
    const tipo = sessionStorage.getItem("tipo");
    if (tipo == "entregador") {
      window.location.href = "/deliveries"
    }
  }, []);

  // Reset para primeira página quando search ou category mudar
  useEffect(() => {
    setCurrentPage(0);
  }, [searchTerm, selectedCategory]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // A busca será feita automaticamente pelo ProductGrid através das props
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    // Rolagem suave para o topo dos produtos
    window.scrollTo({ top: 600, behavior: 'smooth' });
  };

  const handleTotalPagesChange = (pages: number) => {
    setTotalPages(pages);
  };

  return (
    <main>
      <section className="container-fluid py-5 px-4">
        {/* BANNER PRINCIPAL */}
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">EzOffer</h2>
            <p className="text-secondary mb-4">
              Sua plataforma de compra e venda de produtos usados.
            </p>
            {
              !id &&
              <div className="d-flex gap-3">
                <Link className="btn btn-success" to="/chooseUser">
                  Crie sua conta
                </Link>
                <Link className="link-secondary align-self-center" to="/login">
                  Já tem uma conta? Entrar
                </Link>
              </div>
            }
            
          </div>

          <div className="col-lg-6">
            <div
              className="w-100 bg-white rounded-3 border d-flex align-items-center justify-content-center"
              style={{ minHeight: "260px" }}
            >
              <div className="text-center text-muted">
                <i className="fa-solid fa-store fa-3x mb-3"></i>
                <p>Encontre os melhores produtos usados</p>
              </div>
            </div>
          </div>
        </div>

        {/* SEÇÃO DE CATEGORIAS E PESQUISA */}
        <div className="d-flex flex-wrap align-items-center gap-3 mt-5">
          {/* Botões de categorias */}
          {/* Barra de pesquisa */}
          <div className="flex-grow-1 d-flex justify-content-center">
            <form onSubmit={handleSearch} className="input-group" style={{ maxWidth: "400px" }}>
              <input
                type="text"
                className="form-control"
                placeholder="Pesquisar produtos..."
                aria-label="Pesquisar produtos"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-success" type="submit">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>
          </div>

          {/* Badges das categorias */}
          <div className="d-flex gap-2">
            {categories.map((cat) => (
              <span 
                key={cat.value}
                className={`badge border cursor-pointer ${
                  selectedCategory === cat.value ? "text-bg-success" : "text-bg-light"
                }`}
                onClick={() => setSelectedCategory(
                  selectedCategory === cat.value ? "" : cat.value
                )}
                style={{ cursor: 'pointer' }}
              >
                {cat.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO DE PRODUTOS */}
      <section className="container-fluid pb-4 px-4">
        <div className="d-flex justify-content-between align-items-end mb-3">
          <h3 className="fs-4 m-0">
            {searchTerm || selectedCategory ? "Resultados da busca" : "Para você"}
            {(searchTerm || selectedCategory) && (
              <small className="text-muted ms-2 fs-6">
                {searchTerm && `"${searchTerm}"`}
                {searchTerm && selectedCategory && " • "}
                {selectedCategory && categories.find(c => c.value === selectedCategory)?.label}
              </small>
            )}
          </h3>
          {totalPages > 1 && (
            <small className="text-muted">
              Página {currentPage + 1} de {totalPages}
            </small>
          )}
        </div>
        
        <ProductGrid 
          page={currentPage}
          size={12}
          search={searchTerm}
          category={selectedCategory}
          excludeUserId={usuarioLogadoId}
          onTotalPagesChange={handleTotalPagesChange}
        />
        
        {totalPages > 1 && (
          <Pagination 
            paginaAtual={currentPage}
            totalPaginas={totalPages}
            mudarPagina={handlePageChange}
          />
        )}
      </section>

      {/* BANNER FINAL */}
      {!id && 
      <section className="py-5" style={{ backgroundColor: 'var(--azul-escuro)' }}>
        <div className="container-fluid px-4 d-flex flex-column flex-lg-row align-items-center justify-content-between gap-3">
          <div className="text-white">
            <h4 className="mb-1">Pronto para começar a vender?</h4>
            <p className="mb-0 text-white-50">Crie sua conta grátis e publique seu primeiro anúncio hoje.</p>
          </div>
          <div className="d-flex gap-2">
            <Link className="btn btn-success" to="/registerBuyer">Criar conta</Link>
          </div>
        </div>
      </section>
      }
      
    </main>
  );
}