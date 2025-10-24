import React from "react";
import { Card, CardActions, CardContent, CardMedia, Button, Typography } from "@mui/material";

interface ProductProps {
  onAddToCart: (product: { id: number; name: string; price: number; image: string }) => void;
}

const products = [
  { id: 1, title: "White Cotton Shirt", price: 499, description: "Soft breathable cotton shirt", image: "shirt1.png" },
  { id: 2, title: "Dark Grey Casual Shirt", price: 699, description: "Full sleeve stylish shirt", image: "shirt2.png" },
  { id: 3, title: "Green Striped Shirt", price: 649, description: "Trendy green striped shirt", image: "shirt3.png" },
  { id: 4, title: "Blue Denim Jeans", price: 999, description: "Slim-fit blue denim jeans", image: "jeans1.png" },
  { id: 5, title: "Black Formal Pants", price: 899, description: "Elegant black formal wear", image: "pants1.png" },
  { id: 6, title: "Navy Hoodie", price: 1199, description: "Comfortable winter hoodie", image: "hoodie1.png" },
  { id: 7, title: "Casual T-shirt", price: 399, description: "Soft cotton T-shirt", image: "tshirt1.png" },
  { id: 8, title: "Brown Leather Jacket", price: 2499, description: "Premium leather jacket", image: "jacket1.png" },
];

const MenProduct: React.FC<ProductProps> = ({ onAddToCart }) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "30px",
        marginTop: "20px",
      }}
    >
      {products.map((item) => (
        <Card
          key={item.id}
          sx={{
            width: 260,
            borderRadius: 3,
            boxShadow: 3,
            transition: "transform 0.3s",
            "&:hover": { transform: "scale(1.03)" },
          }}
        >
          <CardMedia component="img" height="250" image={item.image} alt={item.title} />
          <CardContent>
            <Typography variant="h6">{item.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {item.description}
            </Typography>
          </CardContent>
          <CardActions sx={{ justifyContent: "space-between" }}>
            <Typography variant="subtitle1" fontWeight="bold">
              ₹{item.price}
            </Typography>
            <Button
              size="small"
              variant="contained"
              color="primary"
              onClick={() =>
                onAddToCart({ id: item.id, name: item.title, price: item.price, image: item.image })
              }
            >
              Buy at ₹{item.price}
            </Button>
          </CardActions>
        </Card>
      ))}
    </div>
  );
};

export default MenProduct;
