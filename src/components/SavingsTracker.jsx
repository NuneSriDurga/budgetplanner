import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Button,
  IconButton,
  Zoom,
  Fade,
  Slide,
  useTheme,
  styled,
} from "@mui/material";
import { AddCircle, RemoveCircle, Edit } from "@mui/icons-material";
import { keyframes } from "@emotion/react";
import Layout from "../components/Layout"; // ✅ Make sure the path is correct

// Pulse animation
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

// Styled Paper
const StyledPaper = styled(Paper)(({ theme }) => ({
  background: `linear-gradient(145deg, ${theme.palette.background.paper}, #f5f7fa)`,
  borderRadius: "16px",
  boxShadow: "0 8px 32px rgba(31, 38, 135, 0.1)",
  backdropFilter: "blur(4px)",
}));

// Styled Button
const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: "12px",
  textTransform: "none",
  fontWeight: 600,
  letterSpacing: "0.5px",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    animation: `${pulse} 0.8s ease`,
    boxShadow: "0 6px 8px rgba(0,0,0,0.15)",
  },
}));

const SavingsTracker = () => {
  const theme = useTheme();
  const [expenses, setExpenses] = useState([
    { id: 1, name: "Groceries", budget: 5000, spent: 4500 },
    { id: 2, name: "Transport", budget: 3000, spent: 3200 },
  ]);
  const [newExpense, setNewExpense] = useState({ id: null, name: "", budget: "", spent: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewExpense({ ...newExpense, [name]: value });
  };

  const addExpense = () => {
    if (newExpense.name && newExpense.budget && newExpense.spent) {
      setExpenses([
        ...expenses,
        {
          id: expenses.length + 1,
          name: newExpense.name,
          budget: parseFloat(newExpense.budget),
          spent: parseFloat(newExpense.spent),
        },
      ]);
      setNewExpense({ id: null, name: "", budget: "", spent: "" });
    }
  };

  const editExpense = (expense) => setNewExpense(expense);

  const updateExpense = () => {
    if (newExpense.name && newExpense.budget && newExpense.spent) {
      setExpenses(
        expenses.map((exp) =>
          exp.id === newExpense.id
            ? {
                ...newExpense,
                budget: parseFloat(newExpense.budget),
                spent: parseFloat(newExpense.spent),
              }
            : exp
        )
      );
      setNewExpense({ id: null, name: "", budget: "", spent: "" });
    }
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
    if (newExpense.id === id) {
      setNewExpense({ id: null, name: "", budget: "", spent: "" });
    }
  };

  const getRemaining = (budget, spent) => budget - spent;

  return (
    <Layout>
      <Fade in timeout={800}>
        <Box
          sx={{
            maxWidth: "100%",
            height: "100vh",
            mx: "auto",
            p: 4,
            background: "linear-gradient(to bottom right, #f9fafc, #f0f4f8)",
            overflowY: "auto",
          }}
        >
          <Slide direction="down" in timeout={500}>
            <Typography
              variant="h3"
              sx={{
                mb: 4,
                textAlign: "center",
                fontWeight: 700,
                color: "#2c3e50",
                textShadow: "#2c3e50",
                letterSpacing: "-0.5px",
                
              }}
            >
              Expense Tracker
            </Typography>
          </Slide>

          <Zoom in timeout={600}>
            <StyledPaper elevation={3} sx={{ p: 4, mb: 4 }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr auto auto" },
                  gap: 2,
                  mb: 3,
                  alignItems: "center",
                }}
              >
                <TextField
                  label="Expense Name"
                  name="name"
                  value={newExpense.name}
                  onChange={handleInputChange}
                  fullWidth
                  variant="outlined"
                  size="small"
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", background: "rgba(255,255,255,0.7)" } }}
                />
                <TextField
                  label="Budget (₹)"
                  name="budget"
                  type="number"
                  value={newExpense.budget}
                  onChange={handleInputChange}
                  fullWidth
                  variant="outlined"
                  size="small"
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", background: "rgba(255,255,255,0.7)" } }}
                />
                <TextField
                  label="Spent (₹)"
                  name="spent"
                  type="number"
                  value={newExpense.spent}
                  onChange={handleInputChange}
                  fullWidth
                  variant="outlined"
                  size="small"
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", background: "rgba(255,255,255,0.7)" } }}
                />
                <StyledButton onClick={newExpense.id ? updateExpense : addExpense} variant="contained" color="primary">
                  {newExpense.id ? "Update" : "Add"}
                </StyledButton>
                {newExpense.id && (
                  <IconButton color="error" onClick={() => setNewExpense({ id: null, name: "", budget: "", spent: "" })}>
                    <RemoveCircle />
                  </IconButton>
                )}
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Name</strong></TableCell>
                      <TableCell><strong>Budget</strong></TableCell>
                      <TableCell><strong>Spent</strong></TableCell>
                      <TableCell><strong>Remaining</strong></TableCell>
                      <TableCell><strong>Actions</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {expenses.map((expense) => (
                      <TableRow key={expense.id}>
                        <TableCell>{expense.name}</TableCell>
                        <TableCell>₹{expense.budget}</TableCell>
                        <TableCell>₹{expense.spent}</TableCell>
                        <TableCell sx={{ color: getRemaining(expense.budget, expense.spent) < 0 ? "red" : "green" }}>
                          ₹{getRemaining(expense.budget, expense.spent)}
                        </TableCell>
                        <TableCell>
                          <IconButton color="primary" onClick={() => editExpense(expense)}>
                            <Edit />
                          </IconButton>
                          <IconButton color="error" onClick={() => removeExpense(expense.id)}>
                            <RemoveCircle />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </StyledPaper>
          </Zoom>
        </Box>
      </Fade>
    </Layout>
  );
};

export default SavingsTracker;
