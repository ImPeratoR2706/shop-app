// src/components/ProductItem.jsx
import React from "react";

export default function ProductItem({ product, onEdit, onDelete }) {
    return (
        <div className="productRow">
            <div className="productMain">
                <div className="productCategory">{product.category}</div>
                <div className="productName">{product.name}</div>
                <div className="productDetails">{product.description}</div>
                <div className="productPrice">
                    {product.price} ₽ | На складе: {product.stock}
                </div>
            </div>
            <div className="productActions">
                <button className="btn" onClick={() => onEdit(product)}>Ред.</button>
                <button className="btn btn--danger" onClick={() => onDelete(product.id)}>Удалить</button>
            </div>
        </div>
    );
}