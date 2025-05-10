import React, { useEffect, useState } from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Grid,
  Paper,
  Avatar,
  Card,
  CardContent,
  CardMedia,
  Button
} from "@mui/material";
import {
  Menu as MenuIcon,
  AccountBalanceWallet,
  AddShoppingCart,
  BarChart,
  Home,
  Savings,
  Logout
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import "../css/Dashboard.css";
import { BASEURL, callApi, getSession, setSession } from "../api";

const drawerWidth = 240;

const Dashboard = () => {
  const [fullname, setFullname] = useState("User");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const csrId = getSession("csrid");
    if (!csrId) {
      setSession("csrid", "", -1);
      window.location.replace("/");
    } else {
      const data = JSON.stringify({ csrid: csrId });
      callApi("POST", BASEURL + "users/getfullname", data, (res) => {
        setFullname(res);
      });
    }
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawerItems = [
    { text: "Income Source", icon: <Home />, path: "/income" },
    { text: "Add Expenses", icon: <AddShoppingCart />, path: "/expenses" },
    { text: "View Budget", icon: <AccountBalanceWallet />, path: "/budget" },
    { text: "Savings", icon: <Savings />, path: "/savings" },
    { text: "Reports", icon: <BarChart />, path: "/reports" }
  ];

  const drawer = (
    <div>
      <Toolbar />
      <Divider />
      <List>
        {drawerItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => navigate(item.path)}
            sx={{
              "&:hover": {
                backgroundColor: "#2c3e50"
              }
            }}
          >
            <ListItemIcon sx={{ color: "white" }}>{item.icon}</ListItemIcon>
            <ListItemText
              primary={item.text}
              primaryTypographyProps={{ style: { color: "white" } }}
            />
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem
          button
          onClick={() => {
            setSession("csrid", "", -1);
            window.location.replace("/");
          }}
          sx={{
            "&:hover": {
              backgroundColor: "#2c3e50"
            }
          }}
        >
          <ListItemIcon sx={{ color: "white" }}>
            <Logout />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{ style: { color: "white" } }}
          />
        </ListItem>
      </List>
    </div>
  );

  const featureCards = [
    {
      title: "Track Your Spending",
      desc: "Monitor where your money goes and keep your expenses under control with visual insights.",
      image: "/images/budget2.jpg"
    },
    {
      title: "Create Smart Budgets",
      desc: "Set monthly limits and save smarter using personalized budget suggestions tailored to your goals.",
      image: "/images/savings.jpg"
    },
    {
      title: "Visual Reports",
      desc: "View insightful charts and graphs to make informed financial decisions easily and efficiently.",
      image: "/images/report.jpg"
    }
  ];

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "#2c3e50"
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
            <Typography
              variant="h6"
              color="inherit"
              sx={{ cursor: "pointer" }}
              onClick={() => navigate("/dashboard")}
            >
              Home
            </Typography>
            <Typography
              variant="h6"
              color="inherit"
              sx={{ cursor: "pointer" }}
              onClick={() => navigate("/profile")}
            >
              Profile
            </Typography>
            <Typography
              variant="h6"
              color="inherit"
              sx={{ cursor: "pointer" }}
              onClick={() => navigate("/about")}
            >
              About Us
            </Typography>
          </Box>

          <Typography
            variant="h5"
            sx={{
              fontFamily: "'Dancing Script', cursive",
              fontWeight: "bold",
              letterSpacing: 2,
              flexGrow: 1,
              textAlign: "center",
              color: "white"
            }}
          >
            Budget Planner
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar>{fullname[0]}</Avatar>
            <Typography variant="body1">{fullname}</Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            backgroundColor: "#34495e",
            color: "white"
          }
        }}
      >
        {drawer}
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Paper
              sx={{
                p: 4,
                textAlign: "center",
                backgroundColor: "#ecf0f1",
                boxShadow: 4,
                borderRadius: 2
              }}
            >
              <Typography
                variant="h4"
                gutterBottom
                fontWeight="bold"
                color="#2c3e50"
              >
                Welcome back, {fullname}!
              </Typography>
              <Typography
                variant="body1"
                sx={{ mt: 2, fontSize: "1.1rem", color: "#555" }}
              >
                Stay in control of your finances by tracking your income and
                expenses, setting goals, and visualizing your progress. Budget
                Planner is your smart financial assistant that helps you take
                the stress out of managing money.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="h5"
              sx={{ mb: 2, fontWeight: "bold", color: "#2c3e50" }}
            >
              Why Use Budget Planner?
            </Typography>
            <Grid container spacing={15} justifyContent="space-between">
              {featureCards.map((feature, index) => (
                <Grid item xs={12} sm={4} key={index}>
                  <Card
                    sx={{
                      maxWidth: 345,
                      boxShadow: 4,
                      transition: "0.3s",
                      "&:hover": { transform: "scale(1.02)" }
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="160"
                      image={feature.image}
                      alt={feature.title}
                    />
                    <CardContent>
                      <Typography
                        gutterBottom
                        variant="h6"
                        component="div"
                        fontWeight="bold"
                      >
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>

          <Grid item xs={12}>
            <Paper sx={{ p: 3, mt: 4, backgroundColor: "#ecf0f1" }}>
              <Typography variant="h6" gutterBottom>
                Recent Transactions
              </Typography>
              <Typography variant="body2" sx={{ color: "#888" }}>
                You haven’t added any transactions yet. Start by adding your
                expenses or income to get insights.
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 2 }}
                startIcon={<AddShoppingCart />}
                onClick={() => navigate("/expenses")}
                style={{ backgroundColor: "#2c3e50" }}
              >
                Add Your First Expense
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;