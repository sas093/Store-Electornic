import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

export default function Admin({ setIsAdmin }) {
  const ADMIN_PASSWORD = "admin123";

  
  const [pass, setPass] = useState("");
  const [login, setLogin] = useState(false);

 
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );
  const [pname, setPname] = useState("");
  const [pprice, setPprice] = useState("");
  const [pimg, setPimg] = useState("");

  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );


  const check = () => {
    if (!pass) return alert("Enter Admin Password");
    if (pass === ADMIN_PASSWORD) {
      setLogin(true);
      setIsAdmin(true);
    } else {
      alert("Wrong Admin Password");
    }
  };

  const logout = () => {
    setLogin(false);
    setPass("");
    setIsAdmin(false);
  };


  const addProduct = () => {
    if (!pname || !pprice || !pimg) {
      alert("Fill all product fields");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: pname,
      price: Number(pprice),
      img: pimg,
    };

    const updated = [...products, newProduct];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    setPname("");
    setPprice("");
    setPimg("");

    alert("Product Added Successfully ");
  };

 
  const deleteOrder = (i) => {
    const updated = orders.filter((_, index) => index !== i);
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  
  if (!login) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg,#1e3c72,#2a5298)",
        }}
      >
        <Paper sx={{ p: 4, width: 320, borderRadius: 3 }}>
          <Typography variant="h5" align="center" mb={2}>
            Admin Login
          </Typography>

          <TextField
            type="password"
            label="Admin Password"
            fullWidth
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Button variant="contained" fullWidth onClick={check}>
            Login
          </Button>
        </Paper>
      </Box>
    );
  }
  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f4f6f8" }}>
      {/* TOP BAR */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <Typography variant="h4">Admin Dashboard</Typography>
        <Button variant="contained" color="error" onClick={logout}>
          Logout
        </Button>
      </Box>

      
      <Box sx={{ mb: 4, p: 3, background: "#fff", borderRadius: 2 }}>
        <Typography variant="h6" mb={2}>
          Add New Product
        </Typography>

        <TextField
          label="Product Name"
          fullWidth
          sx={{ mb: 2 }}
          value={pname}
          onChange={(e) => setPname(e.target.value)}
        />

        <TextField
          label="Price"
          type="number"
          fullWidth
          sx={{ mb: 2 }}
          value={pprice}
          onChange={(e) => setPprice(e.target.value)}
        />

        <TextField
          label="Image URL"
          fullWidth
          sx={{ mb: 2 }}
          value={pimg}
          onChange={(e) => setPimg(e.target.value)}
        />

        <Button variant="contained" onClick={addProduct}>
          Add Product
        </Button>
      </Box>

      
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ background: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "#fff" }}>Name</TableCell>
              <TableCell sx={{ color: "#fff" }}>Mobile</TableCell>
              <TableCell sx={{ color: "#fff" }}>Product</TableCell>
              <TableCell sx={{ color: "#fff" }}>Address</TableCell>
              <TableCell sx={{ color: "#fff" }}>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No Orders Found
                </TableCell>
              </TableRow>
            ) : (
              orders.map((o, i) => (
                <TableRow key={i}>
                  <TableCell>{o.name}</TableCell>
                  <TableCell>{o.mobile}</TableCell>
                  <TableCell>{o.product}</TableCell>
                  <TableCell>{o.address}</TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="contained"
                      color="error"
                      onClick={() => deleteOrder(i)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
