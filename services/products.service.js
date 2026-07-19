const productosFicticios = [
    { id: "1", nombre: "Teclado Mecánico", precio: 45000 },
    { id: "2", nombre: "Mouse Gamer", precio: 25000 }
];

export const getAllProductsService = async () => {
    // Aquí irá la consulta a Firebase en el futuro
    return productosFicticios;
};

export const getProductByIdService = async (id) => {
    return productosFicticios.find(p => p.id === id) || null;
};

export const createProductService = async (productData) => {
    // Simulamos guardar en la nube asignando un ID aleatorio
    const nuevoProducto = { id: Math.random().toString(36).substr(2, 9), ...productData };
    return nuevoProducto;
};

export const createProductService = async (productData) => {
    // Simulamos guardar en la nube asignando un ID aleatorio
    const nuevoProducto = { id: Math.random().toString(36).substr(2, 9), ...productData };
    return nuevoProducto;
};