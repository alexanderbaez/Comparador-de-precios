package ab.Comparador_de_Precios.excepciones;

public class BadRequestException extends ApiException{

    public BadRequestException(String mensaje) {
        super(mensaje);
    }
}
