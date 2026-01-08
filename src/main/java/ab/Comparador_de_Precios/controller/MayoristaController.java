package ab.Comparador_de_Precios.controller;

import ab.Comparador_de_Precios.dto.MayoristaRequestDTO;
import ab.Comparador_de_Precios.dto.MayoristaResponseDTO;
import ab.Comparador_de_Precios.mapper.MayoristaMapper;
import ab.Comparador_de_Precios.models.Mayorista;
import ab.Comparador_de_Precios.service.interfaz.MayoristaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:63342")
@RequestMapping("/api/mayoristas")
public class MayoristaController {

    private final MayoristaService mayoristaService;

    public MayoristaController(MayoristaService mayoristaService) {
        this.mayoristaService = mayoristaService;
    }

    @PostMapping
    public ResponseEntity<MayoristaResponseDTO> crear(
            @Valid @RequestBody MayoristaRequestDTO dto
    ) {
        Mayorista mayorista = MayoristaMapper.toEntity(dto);
        Mayorista creado = mayoristaService.crear(mayorista);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(MayoristaMapper.toDTO(creado));
    }

    @GetMapping
    public List<MayoristaResponseDTO> listar() {
        return mayoristaService.obtenerTodos()
                .stream()
                .map(MayoristaMapper::toDTO)
                .toList();
    }

    @GetMapping("/{id}")
    public MayoristaResponseDTO obtenerPorId(@PathVariable Long id) {
        return MayoristaMapper.toDTO(
                mayoristaService.obtenerPorId(id)
        );
    }

    @PutMapping("/{id}")
    public MayoristaResponseDTO actualizar(
            @PathVariable Long id,
            @Valid @RequestBody MayoristaRequestDTO dto
    ) {
        Mayorista mayorista = MayoristaMapper.toEntity(dto);
        return MayoristaMapper.toDTO(
                mayoristaService.actualizar(id, mayorista)
        );
    }


    @ResponseStatus(HttpStatus.NO_CONTENT)
    @DeleteMapping("/{id}")
    public ResponseEntity<String> eliminarMayorista(@PathVariable Long id) {
        try {
            mayoristaService.eliminar(id);
            return ResponseEntity.ok("Mayorista eliminado correctamente");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }
}
