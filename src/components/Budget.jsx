import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Layout from './Layout';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#FF6347'];

const Budget = () => {
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpenses, setTotalExpenses] = useState(0);

  useEffect(() => {
    // Fetch expenses
    axios
      .get('http://localhost:8080/api/expenses/all') // Adjust URL as needed
      .then((response) => {
        setExpenses(response.data);
        const totalExpenses = response.data.reduce(
          (acc, curr) => acc + parseFloat(curr.amount),
          0
        );
        setTotalExpenses(totalExpenses);
      })
      .catch((error) => console.error('Error fetching expenses:', error));

    // Fetch income
    axios
      .get('http://localhost:8080/api/income/all') // Adjust URL as needed
      .then((response) => {
        setIncome(response.data);
        const totalIncome = response.data.reduce(
          (acc, curr) => acc + parseFloat(curr.amount),
          0
        );
        setTotalIncome(totalIncome);
      })
      .catch((error) => console.error('Error fetching income:', error));
  }, []);

  const balance = totalIncome - totalExpenses;
  const savings = balance;

  const data = expenses.reduce((acc, { category, amount }) => {
    const existing = acc.find((item) => item.name === category);
    if (existing) {
      existing.value += parseFloat(amount);
    } else {
      acc.push({ name: category, value: parseFloat(amount) });
    }
    return acc;
  }, []);

  return (
    <Layout>
      <Container maxWidth="md">
        <Box sx={{ my: 4 }}>
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontFamily: 'Chilanka, cursive',
              fontWeight: 'bold',
              textAlign: 'center',
            }}
          >
            Budget Overview
          </Typography>

          <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
            <Typography variant="h6" gutterBottom>
              Summary
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={3}>
                <Typography>Total Income</Typography>
                <Typography variant="h5">₹{totalIncome}</Typography>
              </Grid>
              <Grid item xs={3}>
                <Typography>Total Expenses</Typography>
                <Typography variant="h5">₹{totalExpenses}</Typography>
              </Grid>
              <Grid item xs={3}>
                <Typography>Remaining Balance</Typography>
                <Typography variant="h5">₹{balance}</Typography>
              </Grid>
              <Grid item xs={3}>
                <Typography>Savings</Typography>
                <Typography variant="h5">₹{savings}</Typography>
              </Grid>
            </Grid>
          </Paper>

          <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
            <Typography variant="h6" gutterBottom>
              Expense Breakdown
            </Typography>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#2c3e50" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>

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
                      secondary={`${expense.category} - ₹${expense.amount}`}
                    />
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Box>
      </Container>
    </Layout>
  );
};

export default Budget;
