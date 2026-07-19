import { db } from '../config/firebase.js';
import { collection, getDocs, doc, getDoc, addDoc, deleteDoc } from 'firebase/firestore';


const productosCollection = collection(db, 'productos');

export const getAllProductsModel = async () => {
    const snapshot = await getDocs(productosCollection);
 
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getProductByIdModel = async (id) => {
    const docRef = doc(db, 'productos', id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) return null;
    return { id: docSnap.id, ...docSnap.data() };
};


export const createProductModel = async (productData) => {
    const docRef = await addDoc(productosCollection, productData);
    return { id: docRef.id, ...productData };
};


export const deleteProductModel = async (id) => {
    const docRef = doc(db, 'productos', id);
    await deleteDoc(docRef);
    return true;
};