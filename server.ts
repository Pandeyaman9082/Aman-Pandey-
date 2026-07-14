import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Products Database
  const products = [
    {
      id: "1",
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 1199,
      originalPrice: 1299,
      discount: 8,
      rating: 4.9,
      reviews: 12450,
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1000&auto=format&fit=crop",
      category: "Flagship Phones",
      isNew: true,
      colors: ["#444546", "#F2F1EC", "#3B3F45", "#2B2D31"],
    },
    {
      id: "2",
      name: "Samsung Galaxy S24 Ultra",
      brand: "Samsung",
      price: 1299,
      originalPrice: 1399,
      discount: 7,
      rating: 4.8,
      reviews: 9800,
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=1000&auto=format&fit=crop",
      category: "Flagship Phones",
      isNew: true,
      colors: ["#2B2B2B", "#E3D3C4", "#4E5667"],
    },
    {
      id: "3",
      name: "Google Pixel 8 Pro",
      brand: "Google Pixel",
      price: 999,
      originalPrice: 1099,
      discount: 9,
      rating: 4.7,
      reviews: 5600,
      image: "https://images.unsplash.com/photo-1598327105666-5b89351cb31b?q=80&w=1000&auto=format&fit=crop",
      category: "Camera Phones",
      isNew: false,
      colors: ["#89B3D9", "#EFEFEF", "#1D1D1D"],
    },
    {
      id: "4",
      name: "OnePlus 12",
      brand: "OnePlus",
      price: 799,
      originalPrice: 899,
      discount: 11,
      rating: 4.6,
      reviews: 4300,
      image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=1000&auto=format&fit=crop",
      category: "Premium Phones",
      isNew: true,
      colors: ["#00574B", "#222222"],
    },
    {
      id: "5",
      name: "Nothing Phone (2)",
      brand: "Nothing",
      price: 599,
      originalPrice: 649,
      discount: 8,
      rating: 4.5,
      reviews: 3200,
      image: "https://images.unsplash.com/photo-1688636885376-78a05c3080ff?q=80&w=1000&auto=format&fit=crop",
      category: "Premium Phones",
      isNew: false,
      colors: ["#E8E8E8", "#1E1E1E"],
    },
    {
      id: "6",
      name: "Xiaomi 14 Ultra",
      brand: "Xiaomi",
      price: 1099,
      originalPrice: 1199,
      discount: 8,
      rating: 4.7,
      reviews: 2100,
      image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=1000&auto=format&fit=crop",
      category: "Camera Phones",
      isNew: true,
      colors: ["#000000", "#FFFFFF"],
    }
  ];

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  app.get("/api/products/featured", (req, res) => {
    res.json(products.slice(0, 4));
  });

  app.post("/api/payment/stripe", (req, res) => {
    // Mock stripe integration
    res.json({ clientSecret: "mock_secret_key" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
