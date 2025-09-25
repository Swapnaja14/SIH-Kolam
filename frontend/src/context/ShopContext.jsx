import React, { createContext, useState } from "react";

// Sample products (move this here)

const productsData = [
  {
    id: 1,
    name: "Kolam Printed Clay Pot",
    category: "Pots",
    price: 1200,
    image:
      "https://www.mudfingers.com/cdn/shop/products/01_cd5010ff-add4-4027-915e-dbe588fca354_1200x1600.jpg?v=1609993530",
    desc: "Handcrafted clay pot with traditional Kolam design, perfect for home décor.",
    seller: "MudFingers Artisans",
  },
  {
    id: 2,
    name: "Kolam Design Bedsheet",
    category: "Bedsheets",
    price: 1800,
    image:
      "https://www.jaipurfabric.com/cdn/shop/files/dbs81772-798154_l.jpg?v=1722005940",
    desc: "Soft cotton bedsheet with vibrant Kolam pattern, ideal for a cozy bedroom.",
    seller: "Jaipur Fabrics",
  },
  {
    id: 3,
    name: "Kolam Pattern Saree",
    category: "Clothes",
    price: 2500,
    image:
      "https://yourstore.io/api/uploads/655841a28de10c6f4819daf4/products/1736321354212-157390.webp",
    desc: "Elegant saree featuring intricate Kolam motifs, suitable for festive occasions.",
    seller: "YourStore Collections",
  },
  {
    id: 4,
    name: "Decorative Kolam Pot",
    category: "Pots",
    price: 1500,
    image: "https://i.postimg.cc/sGZZmv2m/unnamed.png",
    desc: "Decorative pot with colorful Kolam patterns, perfect for gifting.",
    seller: "Artisan Creations",
  },
  {
    id: 5,
    name: "Kolam Cotton Door Curtain",
    category: "Bedsheets",
    price: 2000,
    image:
      "https://brownliving.in/cdn/shop/files/sustainable-kollam-cotton-door-curtain-7-x4-ft-set-of-2-by-playful-stitches-at-brownliving-986648.png?v=1748607899&width=1200",
    desc: "Eco-friendly cotton door curtain featuring traditional Kolam designs.",
    seller: "BrownLiving",
  },
  {
    id: 6,
    name: "Kolam Kurti",
    category: "Clothes",
    price: 2200,
    image:
      "https://m.media-amazon.com/images/I/61sKP00bvPS.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    desc: "Comfortable Kurti with artistic Kolam prints, perfect for casual wear.",
    seller: "Amazon Fashion",
  },
];

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState(productsData);
  const [cartItems, setCartItems] = useState([]);

  // Add item to cart
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Update quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: quantity } : item
      )
    );
  };

  const addProduct = (product) => {
    setProducts((prev) => [...prev, product]);
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        setProducts,
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        addProduct,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
