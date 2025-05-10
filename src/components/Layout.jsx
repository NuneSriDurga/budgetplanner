import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Box,
  CssBaseline,
  Divider,
} from "@mui/material";
import {
  Menu as MenuIcon,
  AccountBalanceWallet,
  AddShoppingCart,
  BarChart,
  Home,
  Savings,
  Logout,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { getSession, setSession, callApi, BASEURL } from "../api";

const drawerWidth = 240;

const Layout = ({ children }) => {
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
    { text: "Reports", icon: <BarChart />, path: "/reports" },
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
                backgroundColor: "#2c3e50",
              },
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
              backgroundColor: "#2c3e50",
            },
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

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "#2c3e50",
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
              color: "white",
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
            color: "white",
          },
        }}
      >
        {drawer}
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
