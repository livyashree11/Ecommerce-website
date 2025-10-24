import React from "react";
import { Typography, Box, Divider, Paper } from "@mui/material";
import WomenProduct from "./Womenproduct";
import MenProduct from "./Menproduct";

interface ProductProps {
  onAddToCart: (product: { id: number; name: string; price: number; image: string }) => void;
}

const Products: React.FC<ProductProps> = ({ onAddToCart }) => {
  return (
    <Box
      sx={{
        textAlign: "center",
        py: 5,
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
        Our Products
      </Typography>

      <Divider sx={{ my: 3 }} />

      
      <Paper
        elevation={6}
        sx={{
          width: "90%",
          margin: "auto",
          p: 4,
          borderRadius: "16px",
          backgroundColor: "#fff",
          border: "2px solid #e0e0e0",
        }}
      >
        <Typography variant="h5" gutterBottom>
          👔 Men’s Fashion Collection
        </Typography>
        <MenProduct onAddToCart={onAddToCart} />

        <Divider sx={{ my: 5 }} />

        <Typography variant="h5" gutterBottom>
          👗 Women’s Fashion Collection
        </Typography>
        <WomenProduct onAddToCart={onAddToCart} />
      </Paper>
    </Box>
  );
};

export default Products;
