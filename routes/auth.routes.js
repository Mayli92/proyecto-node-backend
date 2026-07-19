import { Router } from 'express';
const router = Router();


router.post('/login', (req, res) => {
    const { email, password } = req.body;

   
    if (email === "admin@empresa.com" && password === "123456") {
        res.json({
            mensaje: "Autenticación exitosa",
            token: "Bearer TOKEN_JWT_SIMULADO_AQUI"
        });
    } else {
        res.status(401).json({
            error: "Error de autenticación",
            mensaje: "Credenciales incorrectas de usuario"
        });
    }
});

export default router;