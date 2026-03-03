const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');

const app = express();
const port = 3000;

// Начальные данные (10 товаров)
let products = [
    { id: nanoid(6), name: 'Ноутбук Pro', category: 'Электроника', description: 'Мощный ноутбук для работы', price: 120000, stock: 5 },
    { id: nanoid(6), name: 'Смартфон X', category: 'Электроника', description: 'Новейший смартфон', price: 80000, stock: 10 },
    { id: nanoid(6), name: 'Наушники Bass', category: 'Аксессуары', description: 'Хороший звук', price: 5000, stock: 20 },
    { id: nanoid(6), name: 'Клавиатура Mech', category: 'Аксессуары', description: 'Механическая клавиатура', price: 7000, stock: 15 },
    { id: nanoid(6), name: 'Монитор 4K', category: 'Электроника', description: 'Яркий экран', price: 45000, stock: 3 },
    { id: nanoid(6), name: 'Мышь Wireless', category: 'Аксессуары', description: 'Беспроводная мышь', price: 3000, stock: 25 },
    { id: nanoid(6), name: 'Кресло Office', category: 'Мебель', description: 'Удобное кресло', price: 25000, stock: 8 },
    { id: nanoid(6), name: 'Стол Computer', category: 'Мебель', description: 'Компьютерный стол', price: 15000, stock: 6 },
    { id: nanoid(6), name: 'Лампа LED', category: 'Осветление', description: 'Настольная лампа', price: 2000, stock: 30 },
    { id: nanoid(6), name: 'Коврик XXL', category: 'Аксессуары', description: 'Большой коврик', price: 1500, stock: 50 },
];

// Middleware
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

// Логирование
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}][${req.method}] ${res.statusCode} ${req.path}`);
        if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
            console.log('Body:', req.body);
        }
    });
    next();
});

// Helper
function findProductOr404(id, res) {
    const product = products.find(p => p.id === id);
    if (!product) {
        res.status(404).json({ error: "Product not found" });
        return null;
    }
    return product;
}

// Routes
// POST /api/products
app.post("/api/products", (req, res) => {
    const { name, category, description, price, stock } = req.body;
    if (!name || price === undefined) {
        return res.status(400).json({ error: "Name and price are required" });
    }
    const newProduct = {
        id: nanoid(6),
        name: name.trim(),
        category: category || 'Общее',
        description: description || '',
        price: Number(price),
        stock: Number(stock) || 0,
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// GET /api/products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// GET /api/products/:id
app.get("/api/products/:id", (req, res) => {
    const id = req.params.id;
    const product = findProductOr404(id, res);
    if (!product) return;
    res.json(product);
});

// PATCH /api/products/:id
app.patch("/api/products/:id", (req, res) => {
    const id = req.params.id;
    const product = findProductOr404(id, res);
    if (!product) return;

    const { name, category, description, price, stock } = req.body;
    
    if (name !== undefined) product.name = name.trim();
    if (category !== undefined) product.category = category;
    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = Number(price);
    if (stock !== undefined) product.stock = Number(stock);

    res.json(product);
});

// DELETE /api/products/:id
app.delete("/api/products/:id", (req, res) => {
    const id = req.params.id;
    const exists = products.some(p => p.id === id);
    if (!exists) return res.status(404).json({ error: "Product not found" });
    products = products.filter(p => p.id !== id);
    res.status(204).send();
});

// Error handling
app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
});

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});