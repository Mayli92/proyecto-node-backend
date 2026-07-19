import { 
    getAllProductsService, 
    getProductByIdService, 
    createProductService, 
    deleteProductService 
} from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
    try {
        const products = await getAllProductsService();
        res.json({ mensaje: "Lista de productos obtenida", data: products });
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor", detalle: error.message });
    }
};

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await getProductByIdService(id);
        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json({ mensaje: "Producto encontrado", data: product });
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor", detalle: error.message });
    }
};

export const createProduct = async (req, res) => {
    try {
        const nuevoProducto = await createProductService(req.body);
        res.status(201).json({ mensaje: "Producto creado exitosamente en la nube", data: nuevoProducto });
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor", detalle: error.message });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await deleteProductService(id);
        res.json({ mensaje: `Producto con ID ${id} eliminado correctamente` });
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor", detalle: error.message });
    }
};