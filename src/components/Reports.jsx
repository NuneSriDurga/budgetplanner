import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Alert,
} from "@mui/material";
import { LineChart, Gauge } from "@mui/x-charts";
import Layout from "../components/Layout";
import axios from "axios";

const Reports = () => {
  const [incomeSources, setIncomeSources] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const expenseLimit = 60000;

  useEffect(() => {
    fetchIncomeSources();
    fetchExpenses();
  }, []);

  const fetchIncomeSources = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/income/all");
      setIncomeSources(response.data);
    } catch (error) {
      console.error("Error fetching income sources:", error);
    }
  };

  const fetchExpenses = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/expenses/all");
      setExpenses(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  const totalIncome = incomeSources.reduce(
    (sum, source) => sum + parseFloat(source.amount),
    0
  );

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + parseFloat(expense.amount),
    0
  );

  const overLimit = totalExpenses > expenseLimit;
  const excessAmount = totalExpenses - expenseLimit;

  const chartData = incomeSources.map((source, index) => ({
    x: index + 1,
    y: parseFloat(source.amount),
    label: source.name,
  }));

  return (
    <Layout>
      <Box className="report-container" sx={{ backgroundColor: "#f0f4f7", p: 2 }}>
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            color: "#ffffff",
            backgroundColor: "#658da8",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          Income & Expense Report Summary
        </Typography>

        <Box sx={{ mt: 4, backgroundColor: "#badaf0", borderRadius: "8px", p: 3 }}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ color: "#ffffff", fontWeight: "bold" }}
          >
            Expense Limit Gauge
          </Typography>
          <Gauge
            value={Math.min(totalExpenses, expenseLimit)}
            valueMax={expenseLimit}
            width={300}
            height={200}
            startAngle={-90}
            endAngle={90}
            sx={{
              margin: "auto",
              backgroundColor: "#ffffff",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          />
          <Typography align="center" sx={{ mt: 1, fontSize: "1.2rem", color: "#ffffff" }}>
            ₹{totalExpenses.toLocaleString()} / ₹{expenseLimit.toLocaleString()}
          </Typography>
        </Box>

        {overLimit && (
          <Alert
            severity="warning"
            sx={{
              mt: 4,
              backgroundColor: "#658da8",
              color: "#ffffff",
              fontWeight: "bold",
              borderRadius: "8px",
            }}
          >
            Warning: Expenses exceed your limit by ₹{excessAmount.toLocaleString()}. Please
            reduce your spending to stay within ₹{expenseLimit.toLocaleString()}.
          </Alert>
        )}

        <Paper
          elevation={3}
          sx={{
            p: 3,
            mt: 4,
            mb: 3,
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{ color: "#658da8", fontWeight: "bold" }}
          >
            Total Income: ₹{totalIncome.toLocaleString()}
          </Typography>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ color: "#658da8", fontWeight: "bold" }}
          >
            Total Expenses: ₹{totalExpenses.toLocaleString()}
          </Typography>
        </Paper>

        <Paper
          elevation={3}
          sx={{
            p: 3,
            mb: 3,
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              color: "#ffffff",
              backgroundColor: "#658da8",
              padding: "10px",
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Income Breakdown
          </Typography>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#658da8", color: "white" }}>
                <TableCell>Source</TableCell>
                <TableCell>Amount (₹)</TableCell>
                <TableCell>Frequency</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {incomeSources.map((source, index) => (
                <TableRow
                  key={index}
                  sx={{ "&:nth-of-type(odd)": { backgroundColor: "#ecf0f1" } }}
                >
                  <TableCell>{source.name}</TableCell>
                  <TableCell>{parseFloat(source.amount).toLocaleString()}</TableCell>
                  <TableCell>{source.frequency}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        <Paper
          elevation={3}
          sx={{
            p: 3,
            mb: 3,
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              color: "#ffffff",
              backgroundColor: "#658da8",
              padding: "10px",
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Expense Breakdown
          </Typography>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#658da8", color: "white" }}>
                <TableCell>Category</TableCell>
                <TableCell>Amount (₹)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {expenses.map((expense, index) => (
                <TableRow
                  key={index}
                  sx={{ "&:nth-of-type(odd)": { backgroundColor: "#ecf0f1" } }}
                >
                  <TableCell>{expense.name}</TableCell>
                  <TableCell>{parseFloat(expense.amount).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        <Box sx={{ mt: 4, backgroundColor: "#658da8", borderRadius: "8px", p: 3 }}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ color: "#ffffff", fontWeight: "bold" }}
          >
            Line Chart: Income Sources
          </Typography>
          <LineChart
            xAxis={[{ data: chartData.map((d) => d.x), label: "Source Index" }]}
            series={[{ data: chartData.map((d) => d.y), label: "Amount (₹)" }]}
            height={300}
            sx={{
              border: "1px solid #bdc3c7",
              borderRadius: "10px",
              backgroundColor: "#ffffff",
            }}
          />
        </Box>
      </Box>
    </Layout>
  );
};

export default Reports;
