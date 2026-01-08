package ab.Comparador_de_Precios.mapper;

import ab.Comparador_de_Precios.dto.PrecioResponseDTO;
import ab.Comparador_de_Precios.models.Precio;

public class PrecioMapper {

    public static PrecioResponseDTO toDTO(Precio precio) {
        PrecioResponseDTO dto = new PrecioResponseDTO();
        dto.setId(precio.getId());
        dto.setPrecio(precio.getPrecio());

        dto.setProductoId(precio.getProducto().getId());
        dto.setProductoNombre(precio.getProducto().getNombre());

        dto.setMayoristaId(precio.getMayorista().getId());
        dto.setMayoristaNombre(precio.getMayorista().getNombre());

        return dto;
    }
}