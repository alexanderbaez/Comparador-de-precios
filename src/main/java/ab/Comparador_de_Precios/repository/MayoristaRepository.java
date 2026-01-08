package ab.Comparador_de_Precios.repository;

import ab.Comparador_de_Precios.models.Mayorista;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MayoristaRepository extends JpaRepository<Mayorista, Long> {

    Optional<Mayorista> findByNombre(String nombre);

    boolean existsByNombre(String nombre);
}
