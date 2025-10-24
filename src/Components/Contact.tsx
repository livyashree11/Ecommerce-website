// Contact.tsx
import React from "react";
import { Box, Typography, TextField, Button } from "@mui/material";

const Contact: React.FC = () => {
  return (
    <Box sx={{ maxWidth: 500, margin: "50px auto", textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        📞 Contact Us
      </Typography>
      <Typography variant="body1" gutterBottom>
        We'd love to hear from you! Please fill out the form below.
      </Typography>

      <Box component="form" sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField label="Name" variant="outlined" fullWidth />
        <TextField label="Email" variant="outlined" fullWidth />
        <TextField
          label="Message"
          multiline
          rows={4}
          variant="outlined"
          fullWidth
        />
        <Button variant="contained" color="primary">
          Send Message
        </Button>
      </Box>
    </Box>
  );
};

export default Contact;
