import { useEffect, useState } from "react";
import CardDelivery from "../components/CardDelivery";

interface Pedido {
  id: number;
  produto: {
    nome: string;
    descricao: string;
    peso: number;
    tamanho: string;
  };
  comprador: {
    endereco: {
      logradouro: string;
      cidade: string;
      estado: string;
    };
  };
  vendedor: {
    endereco: {
      logradouro: string;
      cidade: string;
      estado: string;
    };
  };
  distancia: number;
  frete: number;
  valorAcordado: number;
}

export default function Deliveries() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPedidosPagos() {
      try {
        const response = await fetch("http://localhost:5000/api/entregas/pagos");
        
        if (!response.ok) {
          throw new Error("Erro ao buscar pedidos");
        }
        
        const data = await response.json();
        setPedidos(data.content || data); // Adapta para paginação ou array simples
      } catch (err) {
        setError("Erro ao carregar entregas disponíveis");
        console.error("Erro:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPedidosPagos();
  }, []);

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center my-5">
        <div className="text-center">
          <p>Carregando entregas disponíveis...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex flex-column align-items-center my-5">
        <div className="text-center">
          <p className="text-danger">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column align-items-center my-5">
      <div>
        <p>Entregas</p>
        <h1 className="verde">Entregas disponíveis</h1>
        <p>Escolha entregas que deseja realizar</p>

        {pedidos.length === 0 ? (
          <div className="text-center">
            <p>Nenhuma entrega disponível no momento</p>
          </div>
        ) : (
          pedidos.map((pedido, index) => (
            <CardDelivery 
              key={pedido.id}
              pedido={pedido}
              numero={pedido.id}
            />
          ))
        )}
      </div>
    </div>
  );
}