package ab.Comparador_de_Precios.service.interfaz;

import ab.Comparador_de_Precios.models.Precio;

import java.util.List;

public interface PrecioService {

    // CRUD
    Precio crear(Long productoId, Long mayoristaId, Precio precio);
    Precio actualizar(Long id, Precio precio);
    void eliminar(Long id);
    Precio obtenerPorId(Long id);
    List<Precio> obtenerTodos();

    // Negocio
    List<Precio> obtenerPorProducto(Long productoId);
    Precio obtenerMasBaratoPorProducto(Long productoId);
}
