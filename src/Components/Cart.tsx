import React from "react";
import { Button, Typography } from "@mui/material";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartProps {
  cartItems: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

const Cart: React.FC<CartProps> = ({ cartItems, onRemove, onUpdateQuantity }) => {
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4">🛒 Cart</Typography>
      {cartItems.length === 0 ? (
        <Typography>Your cart is empty</Typography>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img src={item.image} alt={item.name} width={50} height={50} />
                <div>
                  <Typography>{item.name}</Typography>
                  <Typography>₹{item.price}</Typography>
                </div>
              </div>
              <div>
                <Button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} disabled={item.quantity === 1}>
                  -
                </Button>
                {item.quantity}
                <Button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</Button>
                <Button onClick={() => onRemove(item.id)} color="error">
                  Remove
                </Button>
              </div>
            </div>
          ))}
          <Typography>Total: ₹{total}</Typography>
        </>
      )}
    </div>
  );
};

export default Cart;
