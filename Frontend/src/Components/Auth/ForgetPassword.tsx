import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Divider,
  CircularProgress,
  Link,
} from "@mui/material";

export default function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:3000/users/forget-password",
        { email }
      );
      setMessage(response.data.message);

      localStorage.setItem("resetToken", response.data.resetToken);
      localStorage.setItem("resetEmail", email);

      navigate("/reset-password");
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      {/* Left Side with Background Image */}
      <Grid
        item
        xs={false}
        md={7}
        sx={{
          backgroundImage:
            "url('https://img.lovepik.com/photo/45010/2349.jpg_wh860.jpg')",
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
            bgcolor: "rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
            p: 4,
          }}
        >
          <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2 }}>
            Forgot your password?
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 400 }}>
            Don’t worry! Enter your registered email and we’ll help you reset it
            securely.
          </Typography>
        </Box>
      </Grid>

      {/* Right Side Form */}
      <Grid
        item
        xs={12}
        md={5}
        component={Paper}
        elevation={6}
        square
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Box sx={{ width: "80%", maxWidth: 400 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
            Reset Password
          </Typography>

          {message && (
            <Typography
              sx={{
                color: message.toLowerCase().includes("sent") ? "green" : "red",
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
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                mb: 2,
                backgroundColor: "#f57224",
                height: 45,
                fontWeight: "bold",
              }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} sx={{ color: "white" }} />
              ) : (
                "Send Reset Link"
              )}
            </Button>
          </form>

          <Divider sx={{ my: 2 }}>OR</Divider>

          <Typography sx={{ textAlign: "center" }}>
            Remembered your password?{" "}
            <Link href="/login" underline="hover" sx={{ color: "#1976d2" }}>
              Back to Login
            </Link>
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}
