import { useState, useEffect, useRef } from 'react';
import '../styles/chat.css';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

interface Mensagem {
    id: number;
    conteudo: string;
    remetenteId: number;
    chatId: number;
    oferta?: number;
    dataEnvio: string;
    ehOferta?: boolean;
    remetenteNome?: string;
}

interface Chat {
    id: number;
    produtoNome: string;
    produtoImagemUrl?: string;
    outroUsuarioId: number;
    outroUsuarioNome: string;
    ultimaMensagem?: string;
    dataUltimaMensagem?: string;
    dataCriacao: string;
}

export default function Chat() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const chatId = searchParams.get('chatId');
    const [popup, setPopup] = useState<string | null>(null);
    const [oferta, setOferta] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [mensagens, setMensagens] = useState<Mensagem[]>([]);
    const [chats, setChats] = useState<Chat[]>([]);
    const [loading, setLoading] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Obter ID do usuário atual do sessionStorage
    const usuarioAtualId = Number(sessionStorage.getItem("id"));

    // 🔥 CARREGAR LISTA DE CHATS DO USUÁRIO
    const carregarChats = async () => {
        try {
            const response = await fetch(`${API_URL}/api/chat/usuario/${usuarioAtualId}`);
            if (response.ok) {
                const chatsData = await response.json();
                setChats(chatsData);
            }
        } catch (error) {
            console.error("Erro ao carregar chats:", error);
        }
    };

    // 🔥 CARREGAR MENSAGENS DO CHAT ATUAL
    const carregarMensagens = async () => {
        if (!chatId) return;

        try {
            const mensagensResponse = await fetch(`${API_URL}/api/chat/${chatId}/mensagens`);
            if (mensagensResponse.ok) {
                const mensagensData = await mensagensResponse.json();
                setMensagens(mensagensData.content || mensagensData);
            }
        } catch (error) {
            console.error("Erro ao carregar mensagens:", error);
        }
    };

    // 🔥 CARREGAR TUDO NA INICIALIZAÇÃO
    useEffect(() => {
        const carregarTudo = async () => {
            try {
                setLoading(true);
                
                // Carregar lista de chats
                await carregarChats();
                
                // Se tiver chatId, carregar mensagens desse chat
                if (chatId) {
                    await carregarMensagens();
                }
            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            } finally {
                setLoading(false);
            }
        };

        carregarTudo();
    }, [chatId, usuarioAtualId]);

    // 🔥 ATUALIZAÇÃO EM TEMPO REAL - 5 SEGUNDOS (melhor que 1s)
    useEffect(() => {
        if (!chatId) return;

        const intervalId = setInterval(async () => {
            try {
                // Atualizar mensagens do chat atual
                const mensagensResponse = await fetch(`${API_URL}/api/chat/${chatId}/mensagens`);
                if (mensagensResponse.ok) {
                    const novasMensagens = await mensagensResponse.json();
                    const mensagensFormatadas = novasMensagens.content || novasMensagens;
                    
                    setMensagens(prevMensagens => {
                        if (JSON.stringify(prevMensagens) !== JSON.stringify(mensagensFormatadas)) {
                            return mensagensFormatadas;
                        }
                        return prevMensagens;
                    });
                }
                
                // Atualizar lista de chats (para atualizar última mensagem)
                await carregarChats();
            } catch (error) {
                console.error("Erro no carregamento automático:", error);
            }
        }, 1000); // 5 segundos é suficiente

        return () => clearInterval(intervalId);
    }, [chatId]);

    // Adicione este useEffect de volta (modificado)
    useEffect(() => {
        if (mensagens.length > 0) {
            const ultimaMensagem = mensagens[mensagens.length - 1];
            
            // Scroll automático apenas quando o USUÁRIO ATUAL envia mensagem
            if (ultimaMensagem.remetenteId === usuarioAtualId) {
                setTimeout(() => {
                    const areaMensagens = document.getElementById('areaMensagens');
                    if (areaMensagens) {
                        areaMensagens.scrollTop = areaMensagens.scrollHeight;
                    }
                }, 100);
            }
        }
    }, [mensagens, usuarioAtualId]);

    // Adicione este useEffect:
// Scroll automático para qualquer nova mensagem
    useEffect(() => {
        if (mensagens.length > 0) {
            setTimeout(() => {
                const areaMensagens = document.getElementById('areaMensagens');
                if (areaMensagens) {
                    areaMensagens.scrollTop = areaMensagens.scrollHeight;
                }
            }, 100);
        }
    }, [mensagens]);

// E remova o messagesEndRef do JSX

    // 🔥 SELECIONAR CHAT
    const selecionarChat = (chatId: number) => {
        navigate(`/chat?chatId=${chatId}`);
    };

    // 🔥 FORMATAR DATA
    const formatarData = (dataString: string) => {
        const data = new Date(dataString);
        const hoje = new Date();
        
        if (data.toDateString() === hoje.toDateString()) {
            return data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        }
        
        return data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    };

    // 🔥 ENVIAR MENSAGEM DE TEXTO
    // 🔥 ENVIAR MENSAGEM DE TEXTO (CORRIGIDO)
    const enviarMensagem = async () => {
        if (!mensagem.trim() || !chatId) return;

        const mensagemData = {
            conteudo: mensagem,
            // ⚠️ REMOVER oferta: 0 ⚠️
            chatId: Number(chatId),
            remetenteId: usuarioAtualId
        };

        try {
            const response = await fetch(`${API_URL}/api/chat/mensagem`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(mensagemData)
            });

            if (response.ok) {
                const novaMensagem = await response.json();
                setMensagens(prev => [...prev, novaMensagem]);
                setMensagem("");
                
                // Atualizar lista de chats para mostrar nova última mensagem
                await carregarChats();
            } else {
                alert("Erro ao enviar mensagem");
            }
        } catch (error) {
            console.error("Erro:", error);
            alert("Erro ao enviar mensagem");
        }
    };

    // 🔥 ENVIAR PROPOSTA
    const enviarProposta = async () => {
        if (!oferta || !chatId) return;

        const propostaData = {
            conteudo: `Proposta de R$ ${oferta}`,
            oferta: Number(oferta),
            chatId: Number(chatId),
            remetenteId: usuarioAtualId
        };

        try {
            const response = await fetch(`${API_URL}/api/chat/mensagem`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(propostaData)
            });

            if (response.ok) {
                const novaProposta = await response.json();
                setMensagens(prev => [...prev, novaProposta]);
                setOferta("");
                setPopup(null);
                
                // Atualizar lista de chats
                await carregarChats();
            } else {
                alert("Erro ao enviar proposta");
            }
        } catch (error) {
            console.error("Erro:", error);
            alert("Erro ao enviar proposta");
        }
    };

    // 🔥 ENCERRAR/DELETAR CHAT
    const encerrarChat = async () => {
        if (!chatId) return;

        if (!window.confirm("Tem certeza que deseja encerrar este chat? Esta ação não pode ser desfeita.")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/chat/${chatId}?usuarioId=${usuarioAtualId}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                alert("Chat encerrado com sucesso!");
                
                // Remover chat da lista
                setChats(prev => prev.filter(chat => chat.id !== Number(chatId)));
                
                // Se era o chat atual, limpar
                setMensagens([]);
                navigate('/chat'); // Volta para lista sem chat selecionado
            } else {
                alert("Erro ao encerrar chat");
            }
        } catch (error) {
            console.error("Erro:", error);
            alert("Erro ao encerrar chat");
        }
    };

    const fecharPopup = () => {
        setPopup(null);
        setOferta("");
    };

    // 🔥 COMPONENTE DE ITEM DE CHAT NA SIDEBAR
    const ChatItem = ({ chat }: { chat: Chat }) => {
        const isActive = chatId === chat.id.toString();
        
        return (
            <div 
                className={`chat-item ${isActive ? 'active' : ''}`}
                onClick={() => selecionarChat(chat.id)}
                style={{
                    padding: '10px',
                    marginBottom: '5px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    backgroundColor: isActive ? '#e3f2fd' : 'white',
                    border: isActive ? '1px solid #2196f3' : '1px solid #e0e0e0'
                }}
            >
                <div className="d-flex align-items-start">
                    {/* Ícone/Imagem do produto */}
                    <div className="me-3">
                        {chat.produtoImagemUrl ? (
                            <img 
                                src={`${chat.produtoImagemUrl}`}
                                alt={chat.produtoNome}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '5px',
                                    objectFit: 'cover'
                                }}
                            />
                        ) : (
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '5px',
                                backgroundColor: '#f0f0f0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <i className="fa-solid fa-box text-secondary"></i>
                            </div>
                        )}
                    </div>
                    
                    {/* Informações do chat */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="d-flex justify-content-between align-items-start">
                            <h6 className="mb-0 text-truncate" style={{ maxWidth: '120px' }}>
                                {chat.produtoNome}
                            </h6>
                            <small className="text-muted">
                                {chat.dataUltimaMensagem && formatarData(chat.dataUltimaMensagem)}
                            </small>
                        </div>
                        
                        <small className="text-muted d-block text-truncate" style={{ maxWidth: '150px' }}>
                            {chat.outroUsuarioNome}
                        </small>
                        
                        {chat.ultimaMensagem && (
                            <p className="mb-0 text-truncate" style={{ 
                                fontSize: '12px',
                                maxWidth: '150px',
                                color: '#666'
                            }}>
                                {chat.ultimaMensagem}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    if (loading) {
        return <main className='d-flex justify-content-center align-items-center' style={{height: "60vh"}}>
            <h4>Carregando...</h4>
        </main>;
    }

    // Encontrar o chat atual para mostrar informações
    const chatAtual = chats.find(chat => chat.id.toString() === chatId);

    return (
        <main className='d-flex' style={{ minHeight: "60vh" }}>
            {/* SIDEBAR COM LISTA DE CHATS */}
            <div className='d-flex flex-column bg-white px-3 pt-3' style={{
                height: "calc(100vh - 50px)", 
                width: "300px",
                borderRight: "1px solid #dee2e6",
                overflowY: "auto"
            }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className='verde mb-0'>Conversas</h4>
                    <span className="badge bg-primary rounded-pill">
                        {chats.length}
                    </span>
                </div>
                
                {/* LISTA DE CHATS */}
                <div style={{ flex: 1, overflowY: "auto" }}>
                    {chats.length === 0 ? (
                        <div className="text-center py-4">
                            <i className="fa-solid fa-comments fa-2x text-muted mb-3"></i>
                            <p className="text-muted">Nenhuma conversa iniciada</p>
                            <small>Encontre um produto e clique em "Entrar em contato"</small>
                        </div>
                    ) : (
                        chats.map(chat => (
                            <ChatItem key={chat.id} chat={chat} />
                        ))
                    )}
                </div>
            </div>

            {/* ÁREA PRINCIPAL DO CHAT */}
            <div style={{flex: 1}} className='d-flex flex-column'>
                {/* CABEÇALHO DO CHAT ATUAL */}
                <div className='d-flex justify-content-between align-items-center px-4 py-3 border-bottom'>
                    {chatAtual ? (
                        <>
                            <div className="d-flex align-items-center">
                                <div className="me-3">
                                    {chatAtual.produtoImagemUrl ? (
                                        <img 
                                            src={`${chatAtual.produtoImagemUrl}`}
                                            alt={chatAtual.produtoNome}
                                            style={{
                                                width: '45px',
                                                height: '45px',
                                                borderRadius: '8px',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    ) : (
                                        <div style={{
                                            width: '45px',
                                            height: '45px',
                                            borderRadius: '8px',
                                            backgroundColor: '#f0f0f0',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <i className="fa-solid fa-box fa-lg text-secondary"></i>
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h5 className="mb-0">{chatAtual.produtoNome}</h5>
                                    <small className="text-muted">
                                        Com: {chatAtual.outroUsuarioNome}
                                    </small>
                                </div>
                            </div>
                            
                            <div className="d-flex align-items-center">
                                <button 
                                    className="btn btn-outline-danger btn-sm me-2 d-flex align-items-center justify-around"
                                    onClick={encerrarChat}
                                    title="Encerrar chat"
                                >
                                    <p className='m-0 me-2'>Encerrar</p>
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="text-center w-100 py-5">
                            <i className="fa-solid fa-comments fa-3x text-muted mb-3"></i>
                            <h4 className="text-muted">Selecione uma conversa</h4>
                            <p className="text-muted">Escolha um chat na lista ao lado para começar a conversar</p>
                        </div>
                    )}
                </div>

                {/* ÁREA DE MENSAGENS */}
                {chatAtual && (
                    <>
                        {/* ÁREA DE MENSAGENS COM ALTURA FIXA E SCROLL */}
                        <div 
                            className='p-3' 
                            style={{
                                height: 'calc(95vh - 200px)', // ALTURA FIXA
                                overflowY: 'auto', // SCROLL VERTICAL
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                            id="areaMensagens" // ID para possível referência
                        >
                            <div style={{ flex: 1, minHeight: 0 }}> {/* Container interno para scroll */}
                                {mensagens.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="fa-solid fa-comment-dots fa-2x text-white-50 mb-3"></i>
                                        <p className="text-white-50">Nenhuma mensagem ainda</p>
                                        <small className="text-white-50">Envie a primeira mensagem!</small>
                                    </div>
                                ) : (
                                    mensagens.map((msg) => {
                                        const isMensagemUsuarioAtual = msg.remetenteId === usuarioAtualId;

                                        return (
                                            <div key={msg.id} className={`d-flex mb-3 ${isMensagemUsuarioAtual ? 'justify-content-end' : 'justify-content-start'}`}>
                                                <div className='d-flex align-items-end'>
                                                    {/* Avatar do destinatário (esquerda) */}
                                                    {!isMensagemUsuarioAtual && (
                                                        <div className='me-2'>
                                                            <i style={{fontSize: "35px"}} className="fa-solid fa-circle-user text-light"></i>
                                                        </div>
                                                    )}
                                                    
                                                    <div className='d-flex flex-column'>
                                                        {/* MENSAGEM NORMAL */}
                                                        {!msg.oferta && (
                                                            <div className={`rounded p-3 ${isMensagemUsuarioAtual ? 'bg-primary text-white' : 'bg-light'}`}>
                                                                {msg.conteudo}
                                                            </div>
                                                        )}
                                                        
                                                        {/* PROPOSTA */}
                                                        {msg.oferta && msg.oferta > 0 && (
                                                            <div className={`rounded p-3 ${isMensagemUsuarioAtual ? 'bg-success text-white' : 'bg-light'}`}>
                                                                <div className='d-flex align-items-center mb-2'>
                                                                    <i className="fa-solid fa-handshake me-2"></i>
                                                                    <h5 className='mb-0'>
                                                                        {isMensagemUsuarioAtual ? 'Proposta Enviada' : 'Proposta Recebida'}
                                                                    </h5>
                                                                </div>
                                                                <h2 style={{fontSize: "35px"}}>R$ {msg.oferta.toFixed(2)}</h2>
                                                                {!isMensagemUsuarioAtual && (
                                                                    <div className='d-flex justify-content-around mt-2'>
                                                                        <Link to={`/payment?oferta=${msg.oferta}`}>
                                                                            <button style={{width: "120px"}} className='border rounded bg-success text-white'>
                                                                                Aceitar
                                                                            </button>
                                                                        </Link>
                                                                        <button style={{width: "120px"}} className='border rounded bg-danger text-white'>
                                                                            Recusar
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )}
                                                        <small className={`text-white-50 mt-1 ${isMensagemUsuarioAtual ? 'text-end' : 'text-start'}`} style={{fontSize: "11px"}}>
                                                            {new Date(msg.dataEnvio).toLocaleTimeString('pt-BR', { 
                                                                hour: '2-digit', 
                                                                minute: '2-digit' 
                                                            })}
                                                        </small>
                                                    </div>

                                                    {/* Avatar do usuário atual (direita) */}
                                                    {isMensagemUsuarioAtual && (
                                                        <div className='ms-2'>
                                                            <i style={{fontSize: "35px"}} className="fa-solid fa-circle-user text-primary"></i>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        </div>

                        {/* INPUT DE MENSAGEM */}
                        <div className='d-flex justify-content-between align-items-center bg-white p-3 border-top'>
                            <div style={{fontSize: "25px"}}>
                                <i 
                                    className="fa-solid fa-handshake text-primary" 
                                    onClick={() => setPopup("handshake")}
                                    style={{cursor: "pointer"}}
                                    title="Fazer proposta"
                                ></i>
                            </div>
                            <input 
                                style={{flex: 1, margin: "0 15px"}} 
                                type='text' 
                                value={mensagem}
                                placeholder="Digite sua mensagem..."
                                onChange={(e) => setMensagem(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && enviarMensagem()}
                                className="form-control"
                            />
                            <button 
                                className="btn btn-primary"
                                onClick={enviarMensagem}
                                disabled={!mensagem.trim()}
                                style={{fontSize: "20px", padding: "5px 15px"}}
                            >
                                <i className="fa-solid fa-paper-plane"></i>
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* POPUP DE PROPOSTA */}
            {popup === "handshake" && (
                <div className="popup-overlay" style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div className="popup-content" style={{
                        backgroundColor: 'white',
                        padding: '25px',
                        borderRadius: '10px',
                        width: '90%',
                        maxWidth: '400px'
                    }}>
                        <h4>Fazer Proposta</h4>
                        <p className="text-muted mb-3">Digite o valor que deseja oferecer pelo produto</p>
                        <div className="input-group mb-3" style={{
                            border: '1px solid #ced4da',
                            borderRadius: '0.375rem',
                            overflow: 'hidden'
                        }}>
                            <span className="input-group-text" style={{
                                backgroundColor: '#e9ecef',
                                border: 'none',
                                padding: '0.375rem 0.75rem'
                            }}>
                                R$
                            </span>
                            <input 
                                type="number" 
                                value={oferta}
                                placeholder="Valor da proposta"
                                onChange={(e) => setOferta(e.target.value)}
                                className="form-control"
                                style={{
                                    border: 'none',
                                    borderLeft: '1px solid #ced4da',
                                    boxShadow: 'none'
                                }}
                                min="0"
                                step="0.01"
                            />
                        </div>
                        <div className='d-flex justify-content-between mt-4'>
                            <button 
                                className='btn btn-outline-secondary'
                                onClick={fecharPopup}
                            >
                                Cancelar
                            </button>
                            <button 
                                className='btn btn-success'
                                onClick={enviarProposta}
                                disabled={!oferta || Number(oferta) <= 0}
                            >
                                <i className="fa-solid fa-paper-plane me-2"></i>
                                Enviar Proposta
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}