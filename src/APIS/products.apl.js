import api from "./axios";
export const addProduct = (payload)=>api.post('/products',payload);
