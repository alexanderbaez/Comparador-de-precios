package ab.Comparador_de_Precios.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class PrecioResponseDTO {

    private Long id;
    private BigDecimal precio;

    private Long productoId;
    private String productoNombre;

    private Long mayoristaId;
    private String mayoristaNombre;

}