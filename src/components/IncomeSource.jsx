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
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { LineChart } from "@mui/x-charts";
import Layout from "./Layout"; // Import the Layout component

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [newIncome, setNewIncome] = useState({
    id: "",
    name: "",
    amount: "",
    frequency: "",
    familyCount: "",
  });

  useEffect(() => {
    fetchIncomes();
  }, []);

  const fetchIncomes = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/income/all");
      setIncomes(response.data);
    } catch (error) {
      console.error("Error fetching income sources:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewIncome((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddIncome = async () => {
    const { id, name, amount, frequency, familyCount } = newIncome;

    if (!id || !name || !amount || !frequency || !familyCount) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/income/add", [newIncome]);
      setNewIncome({ id: "", name: "", amount: "", frequency: "", familyCount: "" });
      await fetchIncomes(); // Refresh list
    } catch (error) {
      console.error("Error adding income source:", error);
    }
  };

  const handleDeleteIncome = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/income/delete/${id}`);
      await fetchIncomes();
    } catch (error) {
      console.error("Error deleting income source:", error);
    }
  };

  // Prepare data for the chart
  const chartData = incomes.map((income, index) => ({
    x: index + 1,
    y: parseFloat(income.amount),
    label: income.name,
  }));

  return (
    <Layout> {/* Wrap your content inside Layout */}
      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Income Sources
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, marginBottom: 2 }}>
          <TextField
            name="id"
            label="ID"
            type="number"
            value={newIncome.id}
            onChange={handleInputChange}
          />
          <TextField
            name="name"
            label="Name"
            value={newIncome.name}
            onChange={handleInputChange}
          />
          <TextField
            name="amount"
            label="Amount"
            type="number"
            value={newIncome.amount}
            onChange={handleInputChange}
          />
          <TextField
            name="frequency"
            label="Frequency"
            value={newIncome.frequency}
            onChange={handleInputChange}
          />
          <TextField
            name="familyCount"
            label="Family Count"
            type="number"
            value={newIncome.familyCount}
            onChange={handleInputChange}
          />
          <Button variant="contained" onClick={handleAddIncome}>
            Add
          </Button>
        </Box>

        <Paper elevation={3} sx={{ padding: 2, marginBottom: 4 }}>
          <Typography variant="h6" gutterBottom>
            Income List
          </Typography>
          <List>
            {incomes.map((income) => (
              <ListItem
                key={income.id}
                secondaryAction={
                  <IconButton
                    edge="end"
                    aria-label="delete"
                    onClick={() => handleDeleteIncome(income.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={`${income.name} - ₹${income.amount}`}
                  secondary={`ID: ${income.id}, Frequency: ${income.frequency}, Family Count: ${income.familyCount}`}
                />
              </ListItem>
            ))}
          </List>
        </Paper>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h6">Income Visualization</Typography>
          <LineChart
            xAxis={[{
              data: chartData.map((data) => data.x),
              label: "Source Index",
            }]}
            series={[{
              data: chartData.map((data) => data.y),
              label: "Amount",
            }]}
            height={300}
          />
        </Box>
      </Box>
    </Layout>  
  );
};

export default Income;
