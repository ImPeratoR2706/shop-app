// src/api/index.js
import axios from "axios";

const apiClient = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
    }
});

export const api = {
    // Создание товара
    createProduct: async (product) => {
        let response = await apiClient.post("/products", product);
        return response.data;
    },
    // Получение списка товаров
    getProducts: async () => {
        let response = await apiClient.get("/products");
        return response.data;
    },
    // Получение одного товара (если понадобится)
    getProductById: async (id) => {
        let response = await apiClient.get(`/products/${id}`);
        return response.data;
    },
    // Обновление товара
    updateProduct: async (id, product) => {
        let response = await apiClient.patch(`/products/${id}`, product);
        return response.data;
    },
    // Удаление товара
    deleteProduct: async (id) => {
        let response = await apiClient.delete(`/products/${id}`);
        return response.data;
    }
};