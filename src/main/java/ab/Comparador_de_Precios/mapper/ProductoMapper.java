package ab.Comparador_de_Precios.mapper;

import ab.Comparador_de_Precios.dto.ProductoRequestDTO;
import ab.Comparador_de_Precios.dto.ProductoResponseDTO;
import ab.Comparador_de_Precios.models.Producto;

public class ProductoMapper {

    public static Producto toEntity(ProductoRequestDTO dto) {
        Producto p = new Producto();
        p.setNombre(dto.getNombre());
        p.setCategoria(dto.getCategoria());
        return p;
    }

    public static ProductoResponseDTO toDTO(Producto producto) {
        ProductoResponseDTO dto = new ProductoResponseDTO();
        dto.setId(producto.getId());
        dto.setNombre(producto.getNombre());
        dto.setCategoria(producto.getCategoria());
        return dto;
    }
}