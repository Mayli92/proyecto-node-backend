import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        
        if (email === "admin@empresa.com" && password === "123456") {
            
        
            const payload = {
                email: email,
                role: "admin"
            };

            
            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });

            return res.json({
                mensaje: "Autenticación exitosa",
                token: `Bearer ${token}` 
            });
        } else {
            return res.status(401).json({
                error: "Error de autenticación",
                mensaje: "Credenciales incorrectas de usuario"
            });
        }
    } catch (error) {
        return res.status(500).json({
            error: "Internal Server Error",
            mensaje: "Hubo un problema al generar el token"
        });
    }
};