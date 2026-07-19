import { loginService } from '../services/auth.service.js';

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const resultado = await loginService(email, password);
        if (!resultado) {
            return res.status(401).json({
                error: "Error de autenticación",
                mensaje: "Credenciales incorrectas de usuario"
            });
        }
        res.json({ mensaje: "Autenticación exitosa", token: resultado.token });
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor", detalle: error.message });
    }
};