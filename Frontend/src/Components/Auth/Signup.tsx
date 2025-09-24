import { useState } from "react";
import axios from "axios";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Divider,
  Paper,
  CircularProgress,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post("http://localhost:3000/users/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });

      setMessage(response.data.message);
    } catch (error: any) {
      if (error.response) {
        const backendError =
          error.response.data.error || error.response.data.message;
        setMessage(backendError);
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      {/* Left Section with background image */}
      <Grid
        item
        xs={false}
        md={7}
        sx={{
          backgroundImage:
            "url('https://img.lovepik.com/photo/45009/7675.jpg_wh860.jpg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.55)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            p: 4,
            textAlign: "center",
          }}
        >
          <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
            Join Us
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 500 }}>
            Create your account and start exploring amazing deals today!
          </Typography>
        </Box>
      </Grid>

      {/* Right Section (Signup Card) */}
      <Grid
        item
        xs={12}
        md={5}
        component={Paper}
        elevation={0}
        square
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #ffffff, #f9f9f9)",
        }}
      >
        <Box
          sx={{
            width: "85%",
            maxWidth: 420,
            p: 4,
            borderRadius: 3,
            boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Typography
            variant="h5"
            gutterBottom
            sx={{ fontWeight: "bold", textAlign: "center", mb: 2 }}
          >
            Create your account
          </Typography>

          {/* Response Message */}
          {message && (
            <Typography
              variant="body2"
              sx={{
                color: message.includes("success") ? "green" : "red",
                mb: 2,
                textAlign: "center",
              }}
            >
              {message}
            </Typography>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              fullWidth
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <TextField
              margin="normal"
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <TextField
              margin="normal"
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <TextField
              margin="normal"
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                mb: 2,
                background: "linear-gradient(135deg, #f57224, #ff914d)",
                height: 48,
                borderRadius: 2,
                fontWeight: "bold",
                "&:hover": {
                  background: "linear-gradient(135deg, #e65c00, #ff7518)",
                },
              }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} sx={{ color: "white" }} />
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>

          <Divider>OR</Divider>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            sx={{
              mt: 2,
              height: 48,
              borderRadius: 2,
              borderColor: "#ccc",
              "&:hover": { borderColor: "#1976d2", color: "#1976d2" },
            }}
          >
            Continue with Google
          </Button>

          <Typography sx={{ mt: 3, textAlign: "center", fontSize: "0.95rem" }}>
            Already have an account?{" "}
            <a
              href="/login"
              style={{ textDecoration: "none", color: "#1976d2" }}
            >
              Login
            </a>
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}
