package ab.Comparador_de_Precios.mapper;

import ab.Comparador_de_Precios.dto.MayoristaRequestDTO;
import ab.Comparador_de_Precios.dto.MayoristaResponseDTO;
import ab.Comparador_de_Precios.models.Mayorista;

public class MayoristaMapper {

    public static Mayorista toEntity(MayoristaRequestDTO dto) {
        Mayorista m = new Mayorista();
        m.setNombre(dto.getNombre());
        m.setDescripcion(dto.getDescripcion());
        return m;
    }

    public static MayoristaResponseDTO toDTO(Mayorista mayorista) {
        MayoristaResponseDTO dto = new MayoristaResponseDTO();
        dto.setId(mayorista.getId());
        dto.setNombre(mayorista.getNombre());
        dto.setDescripcion(mayorista.getDescripcion());
        return dto;
    }
}