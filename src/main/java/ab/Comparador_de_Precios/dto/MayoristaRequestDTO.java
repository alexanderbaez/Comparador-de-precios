package ab.Comparador_de_Precios.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MayoristaRequestDTO {

    @NotBlank(message = "El nombre del mayorista es obligatorio")
    private String nombre;

    private String descripcion;

}