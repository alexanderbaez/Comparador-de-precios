package ab.Comparador_de_Precios.controller;

import ab.Comparador_de_Precios.dto.PrecioRequestDTO;
import ab.Comparador_de_Precios.dto.PrecioResponseDTO;
import ab.Comparador_de_Precios.mapper.PrecioMapper;
import ab.Comparador_de_Precios.models.Precio;
import ab.Comparador_de_Precios.service.interfaz.PrecioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:63342")
@RequestMapping("/api/precios")
public class PrecioController {

    private final PrecioService precioService;

    public PrecioController(PrecioService precioService) {
        this.precioService = precioService;
    }

    // CRUD

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PrecioResponseDTO crear(
            @RequestParam Long productoId,
            @RequestParam Long mayoristaId,
            @Valid @RequestBody PrecioRequestDTO dto
    ) {
        Precio precio = new Precio();
        precio.setPrecio(dto.getPrecio());

        return PrecioMapper.toDTO(
                precioService.crear(productoId, mayoristaId, precio)
        );
    }

    @GetMapping
    public List<PrecioResponseDTO> listar() {
        return precioService.obtenerTodos()
                .stream()
                .map(PrecioMapper::toDTO)
                .toList();
    }

    @GetMapping("/{id}")
    public PrecioResponseDTO obtenerPorId(@PathVariable Long id) {
        return PrecioMapper.toDTO(
                precioService.obtenerPorId(id)
        );
    }

    @PutMapping("/{id}")
    public PrecioResponseDTO actualizar(
            @PathVariable Long id,
            @Valid @RequestBody PrecioRequestDTO dto
    ) {
        Precio precio = new Precio();
        precio.setPrecio(dto.getPrecio());

        return PrecioMapper.toDTO(
                precioService.actualizar(id, precio)
        );
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        precioService.eliminar(id);
    }

    // 🔥 Negocio

    @GetMapping("/producto/{productoId}")
    public List<PrecioResponseDTO> preciosPorProducto(@PathVariable Long productoId) {
        return precioService.obtenerPorProducto(productoId)
                .stream()
                .map(PrecioMapper::toDTO)
                .toList();
    }

    @GetMapping("/producto/{productoId}/mas-barato")
    public PrecioResponseDTO precioMasBarato(@PathVariable Long productoId) {
        return PrecioMapper.toDTO(
                precioService.obtenerMasBaratoPorProducto(productoId)
        );
    }
}
