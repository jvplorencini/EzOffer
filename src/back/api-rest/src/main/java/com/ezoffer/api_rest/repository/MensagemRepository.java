package com.ezoffer.api_rest.repository;

import com.ezoffer.api_rest.model.Mensagem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MensagemRepository extends JpaRepository<Mensagem, Long> {
    List<Mensagem> findByChatIdOrderByDataEnvioAsc(Long chatId);
}