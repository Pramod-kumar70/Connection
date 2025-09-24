import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Box, Grid, Typography, TextField, Button, Paper, CircularProgress } from "@mui/material";

export default function ResetPassword() {
  const [formData, setFormData] = useState({ newPassword: "", confirmPassword: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const email = localStorage.getItem("resetEmail");

  useEffect(() => {
    if (!email) {
      navigate("/forget-password");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return navigate("/forget-password");

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post("http://localhost:3000/users/reset-password", {
        email,
        password: formData.newPassword,
      });

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
        localStorage.removeItem("resetEmail");
      }, 1500);
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      {/* Left Info Section */}
      <Grid
        item
        xs={12}
        md={7}
        sx={{
          backgroundImage: "url('https://img.lovepik.com/photo/45010/2346.jpg_wh860.jpg')",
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
          <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2 }}>
            Reset Password
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 400 }}>
            Enter your new password to secure your account. Make sure it’s strong and easy to remember.
          </Typography>
        </Box>
      </Grid>

      {/* Right Form Section */}
      <Grid
        item
        xs={12}
        md={5}
        component={Paper}
        elevation={6}
        square
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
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

          <form onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              fullWidth
              label="New Password"
              name="newPassword"
              type="password"
              value={formData.newPassword}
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
                mt: 3,
                mb: 2,
                background: "linear-gradient(135deg, #f57224, #ff914d)",
                height: 48,
                fontWeight: "bold",
                borderRadius: 2,
                "&:hover": { background: "linear-gradient(135deg, #e65c00, #ff7518)" },
              }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Reset Password"}
            </Button>
          </form>

          <Typography sx={{ mt: 2, textAlign: "center", fontSize: "0.95rem" }}>
            Remembered your password?{" "}
            <a href="/login" style={{ textDecoration: "none", color: "#1976d2" }}>
              Login
            </a>
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}
