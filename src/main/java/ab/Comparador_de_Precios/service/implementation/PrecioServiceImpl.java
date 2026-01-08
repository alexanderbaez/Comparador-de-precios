package ab.Comparador_de_Precios.service.implementation;

import ab.Comparador_de_Precios.excepciones.BusinessException;
import ab.Comparador_de_Precios.excepciones.DuplicateResourceException;
import ab.Comparador_de_Precios.excepciones.ResourceNotFoundException;
import ab.Comparador_de_Precios.models.Mayorista;
import ab.Comparador_de_Precios.models.Precio;
import ab.Comparador_de_Precios.models.Producto;
import ab.Comparador_de_Precios.repository.MayoristaRepository;
import ab.Comparador_de_Precios.repository.PrecioRepository;
import ab.Comparador_de_Precios.repository.ProductoRepository;
import ab.Comparador_de_Precios.service.interfaz.PrecioService;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
public class PrecioServiceImpl implements PrecioService {

    private final PrecioRepository precioRepository;
    private final ProductoRepository productoRepository;
    private final MayoristaRepository mayoristaRepository;

    public PrecioServiceImpl(
            PrecioRepository precioRepository,
            ProductoRepository productoRepository,
            MayoristaRepository mayoristaRepository
    ) {
        this.precioRepository = precioRepository;
        this.productoRepository = productoRepository;
        this.mayoristaRepository = mayoristaRepository;
    }

    @Override
    public Precio crear(Long productoId, Long mayoristaId, Precio precio) {

        Producto producto = productoRepository.findById(productoId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Producto no encontrado con id: " + productoId
                ));

        Mayorista mayorista = mayoristaRepository.findById(mayoristaId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Mayorista no encontrado con id: " + mayoristaId
                ));

        precioRepository.findByProductoAndMayorista(producto, mayorista)
                .ifPresent(p -> {
                    throw new DuplicateResourceException(
                            "Ya existe un precio para este producto y mayorista"
                    );
                });

        precio.setProducto(producto);
        precio.setMayorista(mayorista);

        return precioRepository.save(precio);
    }

    @Override
    public Precio actualizar(Long id, Precio precio) {
        Precio existente = obtenerPorId(id);
        existente.setPrecio(precio.getPrecio());
        return precioRepository.save(existente);
    }

    @Override
    public void eliminar(Long id) {
        Precio existente = obtenerPorId(id);
        precioRepository.delete(existente);
    }

    @Override
    public Precio obtenerPorId(Long id) {
        return precioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Precio no encontrado con id: " + id
                ));
    }

    @Override
    public List<Precio> obtenerTodos() {
        return precioRepository.findAll();
    }

    @Override
    public List<Precio> obtenerPorProducto(Long productoId) {
        Producto producto = productoRepository.findById(productoId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Producto no encontrado con id: " + productoId
                ));
        return precioRepository.findByProducto(producto);
    }

    @Override
    public Precio obtenerMasBaratoPorProducto(Long productoId) {
        return obtenerPorProducto(productoId).stream()
                .min(Comparator.comparing(Precio::getPrecio))
                .orElseThrow(() -> new BusinessException(
                        "No hay precios cargados para este producto"
                ));
    }
}

