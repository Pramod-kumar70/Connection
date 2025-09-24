import { AppBar, Toolbar, Typography, Button, Box, IconButton, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useTheme } from "@mui/material/styles";
import { Link } from "react-router-dom";

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <AppBar
      position="static"
      elevation={4}
      sx={{
        background: "linear-gradient(90deg, #f57224, #ff914d)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Logo / Title */}
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            textDecoration: "none",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.5rem",
          }}
        >
          Trend Bazzar
        </Typography>

        {/* Menu or Buttons */}
        {isMobile ? (
          <IconButton edge="end" color="inherit">
            <MenuIcon />
          </IconButton>
        ) : (
          <Box>
            <Button
              component={Link}
              to="/login"
              color="inherit"
              sx={{ fontWeight: "bold", marginRight: 2 }}
            >
              Login
            </Button>
            <Button
              component={Link}
              to="/signup"
              color="inherit"
              sx={{
                fontWeight: "bold",
                border: "1px solid white",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
              }}
            >
              Sign Up
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
