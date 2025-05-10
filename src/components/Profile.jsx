import React, { useEffect, useState } from "react";
import {
  Box,
  Avatar,
  Typography,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import { callApi, getSession } from "../api";
import "../css/Profile.css";
import Layout from "./Layout";  // Import the Layout component

const Profile = () => {
  const [fullname, setFullname] = useState("User");
  const [newFullname, setNewFullname] = useState(fullname);
  const [phoneNumber, setPhoneNumber] = useState("123-456-7890");
  const [newPhoneNumber, setNewPhoneNumber] = useState(phoneNumber);
  const [description, setDescription] = useState("This is a short user bio.");
  const [newDescription, setNewDescription] = useState(description);
  const [location, setLocation] = useState("Guntur, India");
  const [dateJoined] = useState("Joined May 2025");
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    const csrId = getSession("csrid");
    if (!csrId) {
      window.location.replace("/");
    } else {
      const data = JSON.stringify({ csrid: csrId });
      callApi("POST", "http://localhost:8080/users/getfullname", data, (res) => {
        setFullname(res);
        setNewFullname(res);
      });

      // Dummy fetch for phone, desc, etc.
      setPhoneNumber("987-654-3210");
      setNewPhoneNumber("987-654-3210");
      setDescription("A passionate budget planner. Always tracking, always saving.");
      setNewDescription("A passionate budget planner. Always tracking, always saving.");
    }
  }, []);

  const handleEditClick = () => setIsEditMode(true);

  const handleSaveClick = () => {
    const csrId = getSession("csrid");
    if (csrId) {
      if (newFullname !== fullname) {
        callApi("POST", "http://localhost:8080/users/updatefullname", JSON.stringify({ csrid: csrId, fullname: newFullname }), () => {
          setFullname(newFullname);
        });
      }
      setPhoneNumber(newPhoneNumber);
      setDescription(newDescription);
    }
    setIsEditMode(false);
  };

  return (
    <Layout>  {/* Wrapping the Profile component inside Layout for navigation */}
      <Box className="profile-container">
        <Card className="profile-card" elevation={6}>
          <CardContent>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={4} className="avatar-section">
                {/* Profile Avatar with Image */}
                <Avatar
                  className="profile-avatar-large"
                  src="/images/profile.jpg"  // Path to the image in the public folder
                  alt="Profile Picture"
                  sx={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",  // Ensuring it's circular
                    objectFit: "cover",   // Ensuring image covers the avatar area
                  }}
                />
                <Typography variant="h5" sx={{ mt: 2 }}>
                  {isEditMode ? (
                    <TextField
                      value={newFullname}
                      onChange={(e) => setNewFullname(e.target.value)}
                      fullWidth
                      label="Full Name"
                    />
                  ) : (
                    fullname
                  )}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {dateJoined}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={8}>
                <Typography variant="h6" gutterBottom>
                  Contact Information
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Typography variant="body1">
                  <strong>Email:</strong> yasaswivallabhaneni11@gmail.com
                </Typography>
                <Typography variant="body1">
                  <strong>Phone:</strong>{" "}
                  {isEditMode ? (
                    <TextField
                      value={newPhoneNumber}
                      onChange={(e) => setNewPhoneNumber(e.target.value)}
                      fullWidth
                      size="small"
                      sx={{ mt: 1 }}
                    />
                  ) : (
                    phoneNumber
                  )}
                </Typography>
                <Typography variant="body1">
                  <strong>Location:</strong> {location}
                </Typography>

                <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
                  About Me
                </Typography>
                <Divider sx={{ mb: 2 }} />
                {isEditMode ? (
                  <TextField
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    multiline
                    fullWidth
                    rows={3}
                  />
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    {description}
                  </Typography>
                )}

                <Box sx={{ mt: 4 }}>
                  {isEditMode ? (
                    <Button variant="contained" onClick={handleSaveClick}>
                      Save Changes
                    </Button>
                  ) : (
                    <Button variant="outlined" onClick={handleEditClick}>
                      Edit Profile
                    </Button>
                  )}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Layout>  
  );
};

export default Profile;
