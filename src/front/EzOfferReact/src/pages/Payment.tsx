import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import logo from '../assets/logo.png';

const API_URL = import.meta.env.VITE_API_URL;

export default function Payment() {
    const { id } = useParams(); // ID do pedido ou pagamento
    const [pedido, setPedido] = useState<any>(null);
    const [qrCode, setQrCode] = useState<string | null>(null);

    // estados para upload do comprovante
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
const [mensagem, setMensagem] = useState("");

    useEffect(() => {
        async function carregarDadosPagamento() {
            try {
                // tenta buscar pagamento
                let response = await fetch(`${API_URL}/api/pagamentos/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setPedido(data);
                } else if (response.status === 404) {
                    // tenta como idPedido
                    const pedidoResp = await fetch(`${API_URL}/api/pedidos/${id}`);
                    

                    if (!pedidoResp.ok) throw new Error('Pedido não encontrado');
                    const pedidoData = await pedidoResp.json();
                    console.log(pedidoData);

                    const dto = {
                        id: pedidoData.id,
                        nomeProduto: pedidoData.produto?.nome,
                        nomeVendedor: pedidoData.vendedor?.nomeCompleto,
                        valorAcordado: pedidoData.valorAcordado ?? pedidoData.valorFinal ?? 0,
                        valorFinal: pedidoData.valorAcordado ?? pedidoData.valorFinal ?? 0,
                        chavePixVendedor: pedidoData.vendedor?.chavePix ?? "",
                        frete: pedidoData.frete ?? 0
                    };
                    setPedido(dto);
                }

                // carrega QR code
                try {
                    const qrResponse = await fetch(`${API_URL}/api/pagamentos/qrcode/${id}`);
                    if (qrResponse.ok) {
                        const blob = await qrResponse.blob();
                        setQrCode(URL.createObjectURL(blob));
                    }
                } catch (e) {}
            } catch (error) {
                console.error('Erro ao carregar informações:', error);
            }
        }

        carregarDadosPagamento();
    }, [id]);

    // ENVIO DO COMPROVANTE
// ...existing code...
const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
        alert("Selecione um arquivo");
        return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await fetch(`${API_URL}/api/pagamentos/${id}/comprovante`, {
            method: "POST",
            body: formData,
        });

        const text = await response.text();
        let data: any;
        try { data = JSON.parse(text); } catch { data = text; }

        if (response.ok) {
            const msg = typeof data === "string" ? data : (data.message || JSON.stringify(data));
            setMensagem(msg);
            alert("Pagamento confirmado com sucesso!");
            setFile(null);
        } else {
            const err = typeof data === "string" ? data : JSON.stringify(data);
            console.error("Erro no upload:", err);
            alert("Erro: " + err);
        }
    } catch (error) {
        console.error("Erro ao enviar comprovante:", error);
        alert("Erro ao enviar comprovante");
    } finally {
        setUploading(false);
    }
};
// ...existing code...

    if (!pedido) {
        return (
            <main className="py-5 text-center">
                <p>Carregando...</p>
            </main>
        );
    }

    return (
        <main className="py-5">
            <div className="d-flex justify-content-center">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="card shadow">
                            <div className="card-header bg-white border-bottom">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex align-items-center">
                                        <img src={logo} alt="Logo" className="me-2" />
                                        <h4 className="mb-0">EzOffer</h4>
                                    </div>
                                    <div className="d-flex align-items-baseline">
                                        <span className="fs-4 fw-bold">R$</span>
                                        <span className="fs-1 fw-bold ms-1">
                                            {Number(pedido.valorAcordado.toFixed(2)) + Number(pedido.frete.toFixed(2))}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="card-body p-4">
                                <div className="row g-4">
                                    {/* Informações do produto */}
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="bg-success rounded-circle d-flex align-items-center justify-content-center me-3"
                                                style={{ width: '40px', height: '40px' }}>
                                                <i className="fas fa-user text-white"></i>
                                            </div>
                                            <span className="fs-5">{pedido.nomeVendedor}</span>
                                        </div>

                                        <h3 className="mb-3">{pedido.nomeProduto}</h3>

                                        <div className="border-top pt-3">
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="text-muted">Preço acordado:</span>
                                                <span className="fw-semibold">
                                                    R$ {pedido.valorFinal.toFixed(2)}
                                                </span>
                                            </div>

                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="text-muted">Frete:</span>
                                                <span className="fw-semibold">
                                                    R$ {pedido.frete.toFixed(2)}
                                                </span>
                                            </div>
                                            
                                            <div className="d-flex justify-content-between mb-2 mt-4">
                                                <span className="text-muted">Preço final:</span>
                                                <span className="fw-semibold">
                                                    R$ {Number(pedido.valorAcordado.toFixed(2)) + Number(pedido.frete.toFixed(2))}
                                                </span>
                                            </div>

                                            <div className="border-top pt-2">
                                                <small className="text-muted">Chave Pix:</small>
                                                <div className="fw-bold font-monospace">
                                                    {pedido.chavePixVendedor}
                                                </div>
                                            </div>

                                    {/* Enviar comprovante */}
                                    <div className="col-12 mt-4">
                                        <h5>Anexar Comprovante do PIX</h5>

                                        <input
                                            type="file"
                                            accept="image/*,.pdf"
                                            className="form-control mt-2"
                                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                                        />

                                        {file && (
                                            <p className="mt-2">
                                                Arquivo selecionado: <strong>{file.name}</strong>
                                            </p>
                                        )}

                                        <button
                                            className="btn btn-success mt-2"
                                            onClick={handleUpload}
                                            disabled={!file}
                                        >
                                            Enviar comprovante
                                        </button>

                                        {mensagem && (
                                            <div className="alert alert-info mt-3">
                                                {mensagem}
                                            </div>
                                        )}
                                    </div>


                                        </div>
                                    </div>

                                    {/* QR CODE + UPLOAD DO COMPROVANTE */}
                                    <div className="col-md-6 text-center">
                                        <div className="border border-success rounded p-4 mb-3 mx-auto"
                                            style={{ width: '200px', height: '200px' }}>
                                            {qrCode ? (
                                                <img src={qrCode} alt="QR Code" className="img-fluid" />
                                            ) : (
                                                <i className="fas fa-qrcode text-success" style={{ fontSize: '4rem' }}></i>
                                            )}
                                        </div>

                                        <p className="text-muted mb-3">
                                            Escaneie o QR Code acima no seu aplicativo bancário
                                            para completar o pagamento.
                                        </p>
                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() => window.print()}
                                        >
                                        <i className="fas fa-print me-2"></i>
                                            Imprimir
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}