
import { Typography, Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate("/products");
  };

  return (
    <Box
      sx={{
        textAlign: "center",
        py: 10,
        backgroundImage: "url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        height: "100vh",
      }}
    >
      <Typography variant="h3" fontWeight="bold" gutterBottom>
        Welcome to Our E-Commerce Store
      </Typography>
      <Typography variant="h6" gutterBottom>
        Discover the best deals on Men & Women Products
      </Typography>

      <Button
        variant="contained"
        onClick={handleShopNow}
        sx={{
          mt: 3,
          backgroundColor: "#fff",
          color: "#1976d2",
          fontWeight: "bold",
          "&:hover": { backgroundColor: "#f1f1f1" },
        }}
      >
        Shop Now
      </Button>
    </Box>
  );
};

export default Home;
