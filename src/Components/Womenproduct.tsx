import React from "react";
import { Card, CardActions, CardContent, CardMedia, Button, Typography } from "@mui/material";

interface ProductProps {
  onAddToCart: (product: { id: number; name: string; price: number; image: string }) => void;
}

const products = [
  { id: 9, title: "Red Silk Saree", price: 1499, description: "Elegant red silk saree", image: "saree1.png" },
  { id: 10, title: "Blue Cotton Kurti", price: 799, description: "Soft printed kurti", image: "kurti1.png" },
  { id: 11, title: "Pink Floral Dress", price: 999, description: "Trendy floral pattern dress", image: "dress1.png" },
  { id: 12, title: "Yellow Lehenga", price: 2499, description: "Traditional festive wear", image: "lehenga1.png" },
  { id: 13, title: "Blue Saree", price: 1699, description: "Designer blue saree", image: "saree2.png" },
  { id: 14, title: "Casual Tops", price: 599, description: "Pack of 2 cotton tops", image: "top1.png" },
  { id: 15, title: "Party Gown", price: 2999, description: "Royal blue party gown", image: "gown1.png" },
  { id: 16, title: "Denim Jacket", price: 1399, description: "Trendy women’s denim jacket", image: "wdenim1.png" },
];

const WomenProduct: React.FC<ProductProps> = ({ onAddToCart }) => {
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

export default WomenProduct;
