// types/chat.ts
export interface Chat {
    id: number;
    produtoNome: string;
    produtoImagemUrl?: string;
    outroUsuarioId: number;
    outroUsuarioNome: string;
    ultimaMensagem?: string;
    dataUltimaMensagem?: string;
    dataCriacao: string;
}

export interface Mensagem {
    id: number;
    conteudo: string;
    remetenteId: number;
    chatId: number;
    oferta?: number;
    dataEnvio: string;
    ehOferta?: boolean;
}