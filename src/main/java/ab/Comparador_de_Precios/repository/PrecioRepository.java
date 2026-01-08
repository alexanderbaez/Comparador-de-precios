package ab.Comparador_de_Precios.repository;

import ab.Comparador_de_Precios.models.Mayorista;
import ab.Comparador_de_Precios.models.Precio;
import ab.Comparador_de_Precios.models.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PrecioRepository extends JpaRepository<Precio, Long> {
    Optional<Precio> findByProductoAndMayorista(Producto producto, Mayorista mayorista);

    List<Precio> findByProducto(Producto producto);

    List<Precio> findByMayorista(Mayorista mayorista);
}
