package com.ezoffer.api_rest.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.ezoffer.api_rest.model.Pagamento;

public interface PagamentoRepository extends JpaRepository<Pagamento, Long> {
    Optional<Pagamento> findById(Long id);
}
