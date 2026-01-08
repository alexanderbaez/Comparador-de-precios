package ab.Comparador_de_Precios.excepciones;

public class ResourceNotFoundException extends ApiException{

    public ResourceNotFoundException(String mensaje) {
        super(mensaje);
    }
}
