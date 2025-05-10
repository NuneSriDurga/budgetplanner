import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  IconButton,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Grid,
  Divider,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import Layout from "./Layout"; // Import the Layout component

const categories = ["Food", "Transport", "Entertainment", "Bills", "Others"];
const paymentModes = ["Cash", "Card", "Online Transfer", "Cheque"];

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [newExpense, setNewExpense] = useState({
    name: "",
    amount: "",
    category: "Food",
    date: "",
    paymentMode: "Cash",
  });
  const [totalIncome, setTotalIncome] = useState(0);
  const [editingExpense, setEditingExpense] = useState(null); // State to handle editing
  const [openDialog, setOpenDialog] = useState(false); // Dialog state for updating

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/expenses/all");
      setExpenses(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewExpense((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleIncomeChange = (e) => {
    setTotalIncome(e.target.value);
  };

  const addExpense = async () => {
    if (newExpense.name && newExpense.amount && newExpense.date) {
      try {
        await axios.post("http://localhost:8080/api/expenses/add", [newExpense]);
        setNewExpense({
          name: "",
          amount: "",
          category: "Food",
          date: "",
          paymentMode: "Cash",
        });
        await fetchExpenses(); // Refresh the list after adding an expense
      } catch (error) {
        console.error("Error adding expense:", error);
      }
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/expenses/delete/${id}`);
      await fetchExpenses(); // Refresh the list after deleting an expense
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  const openEditDialog = (expense) => {
    setEditingExpense(expense);
    setOpenDialog(true);
  };

  const handleUpdateExpense = async () => {
    if (editingExpense) {
      try {
        await axios.put(`http://localhost:8080/api/expenses/update/${editingExpense.id}`, editingExpense);
        setOpenDialog(false);
        await fetchExpenses(); // Refresh the list after updating an expense
      } catch (error) {
        console.error("Error updating expense:", error);
      }
    }
  };

  const handleDialogInputChange = (e) => {
    const { name, value } = e.target;
    setEditingExpense((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Total expenses calculation
  const total = expenses.reduce((acc, curr) => acc + parseFloat(curr.amount), 0);
  const balance = totalIncome - total;

  // Prepare data for the pie chart (group expenses by category)
  const data = expenses.reduce((acc, { category, amount }) => {
    const existing = acc.find((item) => item.name === category);
    if (existing) {
      existing.value += parseFloat(amount);
    } else {
      acc.push({ name: category, value: parseFloat(amount) });
    }
    return acc;
  }, []);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#c87fe1 ", "#FF6347"];

  return (
    <Layout> {/* Wrap your content inside Layout */}
      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Expenses
        </Typography>

        {/* Total Income Input */}
        <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
          <Typography variant="h6" gutterBottom>
            Enter Total Income
          </Typography>
          <TextField
            label="Total Income"
            type="number"
            value={totalIncome}
            onChange={handleIncomeChange}
            fullWidth
            required
          />
        </Paper>

        {/* New Expense Input Form */}
        <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Expense Name"
                name="name"
                value={newExpense.name}
                onChange={handleInputChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Amount"
                name="amount"
                type="number"
                value={newExpense.amount}
                onChange={handleInputChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Category"
                name="category"
                select
                value={newExpense.category}
                onChange={handleInputChange}
                fullWidth
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Payment Mode"
                name="paymentMode"
                select
                value={newExpense.paymentMode}
                onChange={handleInputChange}
                fullWidth
              >
                {paymentModes.map((mode) => (
                  <MenuItem key={mode} value={mode}>
                    {mode}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Date"
                name="date"
                type="date"
                value={newExpense.date}
                onChange={handleInputChange}
                fullWidth
                required
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Button variant="contained" color="primary" onClick={addExpense} fullWidth>
                Add Expense
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* Expense Summary */}
        <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
          <Typography variant="h6" gutterBottom>
            Expense Summary
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography>Total Expenses</Typography>
              <Typography variant="h5">₹{total}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography>Remaining Balance</Typography>
              <Typography variant="h5">₹{balance}</Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Expense Breakdown (Pie Chart) */}
        <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
          <Typography variant="h6" gutterBottom>
            Expense Breakdown
          </Typography>
          <PieChart width={400} height={400}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={150}
              fill="#8884d8"
              label
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </Paper>

        {/* Expense List */}
        <Paper elevation={3} sx={{ padding: 3 }}>
          <Typography variant="h6" gutterBottom>
            Expense List
          </Typography>
          <List>
            {expenses.map((expense, index) => (
              <React.Fragment key={index}>
                <ListItem>
                  <ListItemText
                    primary={expense.name}
                    secondary={`${expense.category} - ₹${expense.amount} | ${expense.paymentMode} | ${expense.date}`}
                  />
                  <IconButton edge="end" onClick={() => handleDeleteExpense(expense.id)}>
                    <DeleteIcon />
                  </IconButton>
                  <Button
                    variant="outlined"
                    color="secondary"
                    onClick={() => openEditDialog(expense)}
                  >
                    Edit
                  </Button>
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </Paper>

        {/* Update Expense Dialog */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
          <DialogTitle>Edit Expense</DialogTitle>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Expense Name"
                  name="name"
                  value={editingExpense?.name || ""}
                  onChange={handleDialogInputChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Amount"
                  name="amount"
                  type="number"
                  value={editingExpense?.amount || ""}
                  onChange={handleDialogInputChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Category"
                  name="category"
                  select
                  value={editingExpense?.category || "Food"}
                  onChange={handleDialogInputChange}
                  fullWidth
                >
                  {categories.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Payment Mode"
                  name="paymentMode"
                  select
                  value={editingExpense?.paymentMode || "Cash"}
                  onChange={handleDialogInputChange}
                  fullWidth
                >
                  {paymentModes.map((mode) => (
                    <MenuItem key={mode} value={mode}>
                      {mode}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Date"
                  name="date"
                  type="date"
                  value={editingExpense?.date || ""}
                  onChange={handleDialogInputChange}
                  fullWidth
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)} color="primary">
              Cancel
            </Button>
            <Button onClick={handleUpdateExpense} color="primary">
              Update
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default Expenses;
