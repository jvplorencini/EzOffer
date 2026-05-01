import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

type Product = {
  id: number | string;
  nome?: string;
  preco?: number;
  categoria?: string;
  descricao?: string;
};

type ProductGridProps = { 
  page?: number; 
  size?: number;
  search?: string;
  category?: string;
  excludeUserId?: number | null;
  onTotalPagesChange?: (totalPages: number) => void;
};

const API_URL = (import.meta as any).env?.VITE_API_URL ?? "http://localhost:5000";

export default function ProductGrid({ 
  page = 0, 
  size = 12, 
  search = "",
  category = "",
  excludeUserId = null,
  onTotalPagesChange
}: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    async function fetchProducts() {
      setLoading(true);
      try {
        // Construir URL com parâmetros de busca
        const params = new URLSearchParams({
          page: page.toString(),
          size: size.toString()
        });

        if (search) {
          params.append('search', search);
        }

        if (category) {
          params.append('categoria', category);
        }

        if (excludeUserId) {
          params.append('usuarioId', excludeUserId.toString());
        }

        console.log('🔍 Parâmetros da busca:', {
          search,
          category,
          excludeUserId,
          url: `${API_URL}/api/produtos?${params}`
        });

        const res = await fetch(`${API_URL}/api/produtos?${params}`);
        if (!res.ok) {
          const text = await res.text().catch(() => "<no body>");
          throw new Error(`HTTP ${res.status} - ${text}`);
        }
        const json = await res.json();
        
        let items: Product[] = [];
        if (Array.isArray(json)) items = json;
        else if (json?.content && Array.isArray(json.content)) items = json.content;
        else if (json?._embedded) {
          const embed = json._embedded;
          const candidate = Object.values(embed).find(v => Array.isArray(v));
          if (Array.isArray(candidate)) items = candidate as Product[];
        }
        
        // Extrair informações de paginação da resposta
        if (json?.totalPages !== undefined) {
          setTotalPages(json.totalPages);
          onTotalPagesChange?.(json.totalPages);
        } else if (json?.pageable) {
          // Fallback para calcular totalPages baseado no totalElements
          const totalElements = json.totalElements || items.length;
          const calculatedPages = Math.ceil(totalElements / size);
          setTotalPages(calculatedPages);
          onTotalPagesChange?.(calculatedPages);
        } else {
          // Se não há informações de paginação, assume 1 página
          setTotalPages(1);
          onTotalPagesChange?.(1);
        }

        if (!items.length) console.debug('ProductGrid: nenhum item retornado do backend', json);
        if (mounted) setProducts(items);
      } catch (err) {
        console.error('ProductGrid fetch error:', err);
        if (mounted) setProducts([]);
        if (mounted) setTotalPages(1);
        onTotalPagesChange?.(1);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProducts();
    return () => {
      mounted = false;
    };
  }, [page, size, search, category, excludeUserId, onTotalPagesChange]);

  function onCardClick(id: Product["id"]) {
    navigate(`/productdetails?id=${encodeURIComponent(String(id))}`);
  }

  if (loading) return <div className="text-center py-4">Carregando produtos...</div>;
  if (!products.length) return <div className="text-center py-4">Nenhum produto encontrado.</div>;

  return (
    <div className="row g-3">
      {products.map((p) => (
        <div key={p.id} className="col-6 col-sm-4 col-md-3">
          <div
            role="button"
            onClick={() => onCardClick(p.id)}
            className="card h-100 border-0 shadow-sm"
            style={{ 
              cursor: "pointer", 
              transition: "all 0.3s ease",
              overflow: "hidden"
            }}
            data-product-id={p.id}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "";
            }}
          >
            <div 
              className="card-body d-flex flex-column p-3"
              style={{ minHeight: "300px" }}
            >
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
                  src={`http://localhost:8080/uploads/${p.id}_1.png?t=${new Date().getTime()}`} 
                  alt={p.nome ?? "Produto"}
                  className="img-fluid h-100 w-auto"
                  style={{ 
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
              
              <div className="flex-grow-1 d-flex flex-column">
                <p className="card-title fw-semibold mb-1 text-truncate" title={p.nome}>
                  {p.nome ?? "Produto"}
                </p>
                <p className="text-muted small mb-1 text-truncate">{p.categoria ?? ""}</p>
                <p className="fw-bold mb-2 text-success fs-5">R$ {Number(p.preco ?? 0).toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}