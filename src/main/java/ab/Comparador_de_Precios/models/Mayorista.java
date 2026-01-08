package ab.Comparador_de_Precios.models;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
        name = "mayoristas",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "nombre")
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Mayorista {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(length = 255)
    private String descripcion;

    @OneToMany(mappedBy = "mayorista", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Precio> precios = new ArrayList<>();
}