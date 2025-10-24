
import React from "react";
import { AppBar, Toolbar, Typography, Button, IconButton, Badge } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ backgroundColor: "#1976d2" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
     
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <Button
            color="inherit"
            onClick={() => navigate("/")}
            sx={{ fontWeight: "bold", textTransform: "none" }}
          >
            Home
          </Button>

          
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            My Store
          </Typography>
        </div>

        
        <div>
          <IconButton color="inherit" onClick={() => navigate("/cart")}>
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
