import '../styles/pagination.css';

type Props = {
    paginaAtual: number;
    totalPaginas: number;
    mudarPagina: (pagina: number) => void;
}

function Pagination({ totalPaginas, paginaAtual, mudarPagina }: Props) {
    // Se não há páginas, não renderiza nada
    if (totalPaginas <= 1) return null;

    const botoes = [];
    
    // Sempre mostra a primeira página
    botoes.push(
        <button 
            key={1}
            className={paginaAtual === 0 ? "pagination-selected" : ""}
            onClick={() => mudarPagina(0)}
        >
            1
        </button>
    );

    // Lógica para mostrar "..." quando necessário
    if (paginaAtual > 2) {
        botoes.push(<span key="left-ellipsis">...</span>);
    }

    // Mostra páginas ao redor da atual
    for (let i = Math.max(1, paginaAtual - 1); i <= Math.min(totalPaginas - 2, paginaAtual + 1); i++) {
        if (i !== 0 && i !== totalPaginas - 1) {
            botoes.push(
                <button 
                    key={i + 1}
                    className={paginaAtual === i ? "pagination-selected" : ""}
                    onClick={() => mudarPagina(i)}
                >
                    {i + 1}
                </button>
            );
        }
    }

    // Lógica para mostrar "..." quando necessário
    if (paginaAtual < totalPaginas - 3) {
        botoes.push(<span key="right-ellipsis">...</span>);
    }

    // Sempre mostra a última página se houver mais de 1 página
    if (totalPaginas > 1) {
        botoes.push(
            <button 
                key={totalPaginas}
                className={paginaAtual === totalPaginas - 1 ? "pagination-selected" : ""}
                onClick={() => mudarPagina(totalPaginas - 1)}
            >
                {totalPaginas}
            </button>
        );
    }

    return (
        <div className="pagination-container">
            <button 
                className="pagination-arrow"
                disabled={paginaAtual === 0}
                onClick={() => mudarPagina(paginaAtual - 1)}
            >
                ‹
            </button>
            
            {botoes}
            
            <button 
                className="pagination-arrow"
                disabled={paginaAtual === totalPaginas - 1}
                onClick={() => mudarPagina(paginaAtual + 1)}
            >
                ›
            </button>
        </div>
    );
}

export default Pagination;