import ButtonGreen from "./ButtonGreen";

interface Produto {
  id: string;
  nome: string;
  descricao: string;
  peso: number;
  largura: string;
  altura: string;
  espessura: string;
}

interface Endereco {
  logradouro: string;
  cidade: string;
  estado: string;
  rua: string;
}

interface Comprador {
  endereco: Endereco;
}

interface Pedido {
  id: number;
  produto: Produto;
  comprador: Comprador;
  vendedor: Comprador;
  distancia: number;
  frete: number;
  valorAcordado: number;
}

type Props = {
  pedido: Pedido;
  numero: number;
}

export default function CardDelivery({ pedido, numero }: Props) {
  const id = sessionStorage.getItem("id");

  const formatarEndereco = (endereco: Endereco) => {
    return `${endereco.logradouro}, ${endereco.cidade} - ${endereco.estado}`;
  };

  const formatarDistancia = (distancia: number) => {
    return distancia < 1 
      ? `${(distancia * 1000).toFixed(0)}m` 
      : `${distancia.toFixed(1)}km`;
  };
const handleClick = async () => {
    try {
        // PRIMEIRO: Criar a entrega
        const entregaResponse = await fetch(
            `http://localhost:5000/api/entregas/escolher?idPedido=${pedido.id}&idEntregador=${id}`, 
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );

        if (entregaResponse.ok) {
            const entregaData = await entregaResponse.json();
            console.log('Entrega aceita com sucesso:', entregaData);
            
            // SEGUNDO: Marcar pedido como EM_TRANSITO
            const pedidoResponse = await fetch(
                `http://localhost:5000/api/pedidos/${pedido.id}/transito`, // Ajuste a URL se necessário
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (pedidoResponse.ok) {
                alert('Entrega escolhida e pedido marcado como em trânsito!');
                window.location.href = "/codes";
            } else {
                const pedidoError = await pedidoResponse.text();
                console.error('Erro ao atualizar status do pedido:', pedidoError);
                alert('Entrega criada, mas erro ao atualizar status do pedido');
            }
        } else {
            const error = await entregaResponse.text();
            console.error('Erro na resposta da entrega:', error);
            alert('Erro ao aceitar entrega: ' + error);
        }
    } catch (err) {
        console.error('Erro na requisição:', err);
        alert('Erro de conexão');
    }
};

  return (
    <div className="d-flex flex-column border rounded bg-light p-3 my-3">
      <div>
        <h3>Pedido {numero}</h3>
      </div>
      <div className="d-flex">
        <img 
          style={{width: "200px", height: "200px"}} 
          src={`http://localhost:8080/uploads/${pedido.produto.id}_1.png?t=${new Date().getTime()}`} 
          alt={pedido.produto.nome} 
        />
        <div className="d-flex flex-column mx-3 ms-5">
          <h5>{pedido.produto.nome}</h5>
          <p><strong>Descrição:</strong> {pedido.produto.descricao}</p>
          <p><strong>Peso:</strong> {pedido.produto.peso || "1"}kg</p>
          <p><strong>Tamanho:</strong> {`${pedido.produto.altura}cm x ${pedido.produto.peso}cm x ${pedido.produto.espessura}cm` || "20cm x 5cm x 5cm"}</p>
          <p><strong>Distância:</strong> {formatarDistancia(pedido.distancia)}</p>
          <p><strong>Valor do frete:</strong> R$ {pedido.frete.toFixed(2)}</p>
        </div>
        <div className="d-flex flex-column justify-content-end">
          <div style={{height: "50px"}}>
            <ButtonGreen
              texto="Escolher entrega" 
              width="200px"
              onClick={handleClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
}