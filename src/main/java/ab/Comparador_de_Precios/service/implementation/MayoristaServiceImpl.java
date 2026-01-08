package ab.Comparador_de_Precios.service.implementation;

import ab.Comparador_de_Precios.excepciones.DuplicateResourceException;
import ab.Comparador_de_Precios.excepciones.ResourceNotFoundException;
import ab.Comparador_de_Precios.models.Mayorista;
import ab.Comparador_de_Precios.repository.MayoristaRepository;
import ab.Comparador_de_Precios.service.interfaz.MayoristaService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MayoristaServiceImpl implements MayoristaService {

    private final MayoristaRepository mayoristaRepository;

    public MayoristaServiceImpl(MayoristaRepository mayoristaRepository) {
        this.mayoristaRepository = mayoristaRepository;
    }

    @Override
    public Mayorista crear(Mayorista mayorista) {
        if (mayoristaRepository.existsByNombre(mayorista.getNombre())) {
            throw new DuplicateResourceException(
                    "Ya existe un mayorista con el nombre: " + mayorista.getNombre()
            );
        }
        return mayoristaRepository.save(mayorista);
    }

    @Override
    public Mayorista actualizar(Long id, Mayorista mayorista) {
        Mayorista existente = obtenerPorId(id);
        existente.setNombre(mayorista.getNombre());
        existente.setDescripcion(mayorista.getDescripcion());
        return mayoristaRepository.save(existente);
    }

    public void eliminar(Long id) {
        // Si no existe, lanza excepción
        Mayorista mayorista = mayoristaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mayorista no encontrado con id " + id));

        mayoristaRepository.delete(mayorista);
    }

    @Override
    public Mayorista obtenerPorId(Long id) {
        return mayoristaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Mayorista no encontrado con id: " + id
                ));
    }

    @Override
    public List<Mayorista> obtenerTodos() {
        return mayoristaRepository.findAll();
    }
}
