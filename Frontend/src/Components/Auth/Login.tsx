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
  Link,
  CircularProgress,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import LockIcon from "@mui/icons-material/Lock";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post("http://localhost:3000/users/login", {
        email: formData.email,
        password: formData.password,
      });

      const { token, user, message } = response.data;
      localStorage.setItem("token", token);
      setMessage(message);
      console.log("User Logged In:", user);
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
            "url('https://png.pngtree.com/thumb_back/fh260/background/20240425/pngtree-training-webinar-e-learning-financial-technology-and-communication-concept-image_15665997.jpg')",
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
            Welcome again
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 500, mb: 4 }}>
            Discover amazing deals and shop securely with us.
          </Typography>

          {/* Features */}
          <Grid container spacing={3} sx={{ maxWidth: 600 }}>
            <Grid item xs={4}>
              <LockIcon sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="body2">Secure Login</Typography>
            </Grid>
            <Grid item xs={4}>
              <ShoppingCartIcon sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="body2">Easy Checkout</Typography>
            </Grid>
            <Grid item xs={4}>
              <SupportAgentIcon sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="body2">24/7 Support</Typography>
            </Grid>
          </Grid>
        </Box>
      </Grid>

      {/* Right Section (Login Card) */}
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
          {/* Logo / Title */}
          <Typography
            variant="h5"
            gutterBottom
            sx={{ fontWeight: "bold", textAlign: "center", mb: 2 }}
          >
            Login to your account
          </Typography>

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

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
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

            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1, mb: 2 }}>
              <Link
                href="/forgot-password"
                underline="hover"
                sx={{ fontSize: "0.9rem", color: "#1976d2", cursor: "pointer" }}
              >
                Forgot Password?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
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
                "Login"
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
            Don’t have an account?{" "}
            <a href="/signup" style={{ textDecoration: "none", color: "#1976d2" }}>
              Sign Up
            </a>
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}
