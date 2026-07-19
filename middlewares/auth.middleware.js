import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const verificarToken = (req, res, next) => {
    // Buscamos el token en los headers de la petición HTTP
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(403).json({
            error: "Acceso denegado",
            mensaje: "No se proporcionó un token de autenticación"
        });
    }

    // El formato suele ser "Bearer TOKEN_AQUÍ", por lo que separamos el string por el espacio
    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(403).json({
            error: "Acceso denegado",
            mensaje: "Formato de token inválido. Debe ser 'Bearer [token]'"
        });
    }

    try {
        // Verificamos que el token sea legítimo usando nuestra clave secreta
        const verificado = jwt.verify(token, process.env.JWT_SECRET);
        
        // Inyectamos los datos del usuario verificado en la petición por si los controladores los necesitan
        req.user = verificado; 
        
        // ¡Todo bien! Le damos el pase al siguiente paso (el controlador)
        next(); 
    } catch (error) {
        return res.status(401).json({
            error: "Token inválido",
            mensaje: "El token ha expirado o es incorrecto"
        });
    }
};