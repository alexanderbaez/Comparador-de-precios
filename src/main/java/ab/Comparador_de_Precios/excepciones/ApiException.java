package ab.Comparador_de_Precios.excepciones;

public class ApiException extends RuntimeException{

    public ApiException(String mensaje) {
        super(mensaje);
    }
}
