package ab.Comparador_de_Precios.service.interfaz;

import ab.Comparador_de_Precios.models.Producto;

import java.util.List;

public interface ProductoService {

    // CRUD
    Producto crear(Producto producto);
    Producto actualizar(Long id, Producto producto);
    void eliminar(Long id);
    Producto obtenerPorId(Long id);
    List<Producto> obtenerTodos();
    List<Producto> buscarProductos(String nombre);
}
