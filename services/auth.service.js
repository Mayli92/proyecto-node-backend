import jsonwebtoken from 'jsonwebtoken';
export const loginService = async (email, password) => {
    // Validación simulada de credenciales
    if (email === "admin@empresa.com" && password === "123456") {
        const payload = { email, role: "admin" };
        const secretKey = process.env.JWT_SECRET || "firma_secreta_por_defecto";
        const token = jsonwebtoken.sign(payload, secretKey, { expiresIn: '2h' });
        return { token: `Bearer ${token}` };
    }
return null;
};