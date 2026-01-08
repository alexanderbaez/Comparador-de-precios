package ab.Comparador_de_Precios.service.interfaz;

import ab.Comparador_de_Precios.models.Mayorista;

import java.util.List;

public interface MayoristaService {

    // CRUD
    Mayorista crear(Mayorista mayorista);
    Mayorista actualizar(Long id, Mayorista mayorista);
    void eliminar(Long id);
    Mayorista obtenerPorId(Long id);
    List<Mayorista> obtenerTodos();
}
