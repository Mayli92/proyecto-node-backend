import { 
    getAllProductsModel, 
    getProductByIdModel, 
    createProductModel, 
    deleteProductModel 
} from '../models/products.model.js';

export const getAllProductsService = async () => {
    return await getAllProductsModel();
};

export const getProductByIdService = async (id) => {
    return await getProductByIdModel(id);
};

export const createProductService = async (productData) => {
    // Aseguramos que el precio se guarde como un número real en Firestore
    if (productData.precio) {
        productData.precio = Number(productData.precio);
    }
    return await createProductModel(productData);
};

export const deleteProductService = async (id) => {
    return await deleteProductModel(id);
};