package ab.Comparador_de_Precios.controller;

import ab.Comparador_de_Precios.dto.ProductoRequestDTO;
import ab.Comparador_de_Precios.dto.ProductoResponseDTO;
import ab.Comparador_de_Precios.mapper.ProductoMapper;
import ab.Comparador_de_Precios.models.Producto;
import ab.Comparador_de_Precios.service.interfaz.ProductoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:63342")
@RequestMapping("/api/productos")
public class ProductoController {

    private final ProductoService productoService;

    public ProductoController(ProductoService productoService) {
        this.productoService = productoService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductoResponseDTO crear(
            @Valid @RequestBody ProductoRequestDTO dto
    ) {
        Producto producto = ProductoMapper.toEntity(dto);
        return ProductoMapper.toDTO(
                productoService.crear(producto)
        );
    }

    @GetMapping
    public List<ProductoResponseDTO> listar() {
        return productoService.obtenerTodos()
                .stream()
                .map(ProductoMapper::toDTO)
                .toList();
    }

    @GetMapping("/{id}")
    public ProductoResponseDTO obtenerPorId(@PathVariable Long id) {
        return ProductoMapper.toDTO(
                productoService.obtenerPorId(id)
        );
    }

    @PutMapping("/{id}")
    public ProductoResponseDTO actualizar(
            @PathVariable Long id,
            @Valid @RequestBody ProductoRequestDTO dto
    ) {
        Producto producto = ProductoMapper.toEntity(dto);
        return ProductoMapper.toDTO(
                productoService.actualizar(id, producto)
        );
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        productoService.eliminar(id);
    }


    @GetMapping("/buscar")
    public ResponseEntity<List<Producto>> buscarProductos(@RequestParam String nombre) {
        List<Producto> productos = productoService.buscarProductos(nombre);
        return ResponseEntity.ok(productos);
    }

}
