package ab.Comparador_de_Precios.service.implementation;

import ab.Comparador_de_Precios.excepciones.ResourceNotFoundException;
import ab.Comparador_de_Precios.models.Producto;
import ab.Comparador_de_Precios.repository.ProductoRepository;
import ab.Comparador_de_Precios.service.interfaz.ProductoService;
import org.springframework.stereotype.Service;
import ab.Comparador_de_Precios.excepciones.DuplicateResourceException;
import java.util.List;

@Service
public class ProductoServiceImpl implements ProductoService {

    private final ProductoRepository productoRepository;

    public ProductoServiceImpl(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    @Override
    public Producto crear(Producto producto) {
        if (productoRepository.existsByNombre(producto.getNombre())) {
            throw new DuplicateResourceException(
                    "Ya existe un producto con el nombre: " + producto.getNombre()
            );
        }
        return productoRepository.save(producto);
    }

    @Override
    public Producto actualizar(Long id, Producto producto) {
        Producto existente = obtenerPorId(id);
        existente.setNombre(producto.getNombre());
        existente.setCategoria(producto.getCategoria());
        return productoRepository.save(existente);
    }

    @Override
    public void eliminar(Long id) {
        Producto existente = obtenerPorId(id);
        productoRepository.delete(existente);
    }

    @Override
    public Producto obtenerPorId(Long id) {
        return productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Producto no encontrado con id: " + id
                ));
    }

    @Override
    public List<Producto> obtenerTodos() {
        return productoRepository.findAll();
    }

    public List<Producto> buscarProductos(String nombre) {
        return productoRepository.findByNombreContainingIgnoreCase(nombre);
    }

}

