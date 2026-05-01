package com.ezoffer.api_rest.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Chat {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "comprador_id")
    private Comprador comprador;

    @ManyToOne
    @JoinColumn(name = "vendedor_id")
    private Comprador vendedor;

    @ManyToOne
    @JoinColumn(name = "produto_id")
    private Produto produto;

    private Boolean ativo = true;
    
    private LocalDateTime dataCriacao = LocalDateTime.now();
    
    // Um chat tem várias mensagens
    @OneToMany(mappedBy = "chat", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Mensagem> mensagens = new ArrayList<>();

    // Método utilitário
    public void adicionarMensagem(Mensagem mensagem) {
        this.mensagens.add(mensagem);
        mensagem.setChat(this);
    }
}