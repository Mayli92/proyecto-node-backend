import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
    res.json({ 
        mensaje: "Lista de todos los productos obtenida correctamente",
        data: [] // Aquí irán los productos de la base de datos más adelante
    });
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ 
        mensaje: `Producto con ID ${id} obtenido correctamente`,
        data: { id, nombre: "Producto simulado" }
    });
});

router.post('/create', (req, res) => {
    const nuevoProducto = req.body;
    res.status(201).json({
        mensaje: "Producto creado exitosamente en la nube",
        data: nuevoProducto
    });
});

router.delete('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ 
        mensaje: `Producto con ID ${id} eliminado correctamente`
    });
});

export default router;