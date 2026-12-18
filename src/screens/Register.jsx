import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Box,
  Button,
  CssBaseline,
  Grid,
  TextField,
  Typography,
  Link,
  CircularProgress,
} from "@mui/material";

export default function SharpRegisterDesign() {
  const navigate = useNavigate();

  // Form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");

  // Message and loading state
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle registration
  const handleRegisterSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");
    setMessage("");

    // Validate required fields
    if (!firstName.trim()) {
      setError("First name is required.");
      return;
    }

    if (!lastName.trim()) {
      setError("Last name is required.");
      return;
    }

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Password is required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    const payload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      password,
      phoneNumber: phoneNumber.trim(),
      address: address.trim(),
    };

    try {
      await axios.post(
        "https://students-learning-api.onrender.com/api/auth",
        payload
      );

      setMessage("Account created successfully!");

      // Clear form fields
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setPhoneNumber("");
      setAddress("");

      // Redirect to login after showing success message
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      if (err.response) {
        setError(
          err.response.data?.message ||
            `Registration failed. Server returned status ${err.response.status}.`
        );
      } else if (err.request) {
        setError(
          "Unable to reach the server. Check your internet connection and try again."
        );
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "clip",
        bgcolor: "#fff",
      }}
    >
      <CssBaseline />

      <Grid
        container
        sx={{
          minHeight: "100vh",
          width: "100%",
          m: 0,
        }}
      >
        {/* LEFT SIDE: BRANDING IMAGE */}
        <Grid
          item
          xs={false}
          sm={4}
          md={7}
          sx={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80)",
            backgroundRepeat: "no-repeat",
            backgroundColor: "#111",
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: { xs: "none", sm: "flex" },
            flexDirection: "column",
            justifyContent: "flex-end",
            p: { sm: 3, md: 6 },
            color: "#fff",
            boxSizing: "border-box",
            minHeight: "100vh",
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 900,
              letterSpacing: "-0.05em",
              mb: 1,
              fontSize: { sm: "1.8rem", md: "3rem" },
              overflowWrap: "anywhere",
            }}
          >
            THE ARCHITECT.
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.75)",
              letterSpacing: { xs: "0.02em", md: "0.05em" },
              fontSize: { xs: "0.65rem", md: "0.875rem" },
            }}
          >
            © 2026 INTERNAL NETWORK SYSTEM.
          </Typography>
        </Grid>

        {/* RIGHT SIDE: REGISTRATION FORM */}
        <Grid
          item
          xs={12}
          sm={8}
          md={5}
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            px: { xs: 2, sm: 3, md: 5 },
            py: { xs: 4, sm: 5, md: 5 },
            bgcolor: "#fff",
            boxSizing: "border-box",
            minWidth: 0,
            minHeight: "100vh",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 400,
              minWidth: 0,
              mx: "auto",
              boxSizing: "border-box",
            }}
          >
            {/* HEADING */}
            <Typography
              variant="h4"
              component="h2"
              sx={{
                fontWeight: 800,
                mb: 1,
                letterSpacing: "-0.03em",
                fontSize: { xs: "1.75rem", sm: "2rem", md: "2.125rem" },
                overflowWrap: "anywhere",
              }}
            >
              {loading ? "CREATING..." : "CREATE ACCOUNT"}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              Register to access your student account.
            </Typography>

            {/* SUCCESS MESSAGE */}
            {message && (
              <Typography
                role="status"
                aria-live="polite"
                variant="body2"
                color="success.main"
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  overflowWrap: "anywhere",
                }}
              >
                {message}
              </Typography>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <Typography
                role="alert"
                aria-live="assertive"
                variant="body2"
                color="error"
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  overflowWrap: "anywhere",
                }}
              >
                {error}
              </Typography>
            )}

            {/* REGISTRATION FORM */}
            <Box
              component="form"
              onSubmit={handleRegisterSubmit}
              noValidate
              sx={{ width: "100%" }}
            >
              <TextField
                margin="dense"
                required
                fullWidth
                label="FIRST NAME"
                name="firstName"
                autoComplete="given-name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                disabled={loading}
                inputProps={{ maxLength: 100 }}
              />

              <TextField
                margin="dense"
                required
                fullWidth
                label="LAST NAME"
                name="lastName"
                autoComplete="family-name"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                disabled={loading}
                inputProps={{ maxLength: 100 }}
              />

              <TextField
                margin="dense"
                required
                fullWidth
                type="email"
                label="EMAIL ADDRESS"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={loading}
                inputProps={{ maxLength: 254 }}
              />

              <TextField
                margin="dense"
                required
                fullWidth
                type="password"
                label="PASSWORD"
                name="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={loading}
                inputProps={{ minLength: 8, maxLength: 128 }}
                helperText="Use at least 8 characters."
              />

              <TextField
                margin="dense"
                required
                fullWidth
                label="PHONE NUMBER"
                name="phoneNumber"
                autoComplete="tel"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
                disabled={loading}
                inputProps={{ maxLength: 30 }}
              />

              <TextField
                margin="dense"
                required
                fullWidth
                label="ADDRESS"
                name="address"
                autoComplete="street-address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                disabled={loading}
                inputProps={{ maxLength: 250 }}
              />

              {/* SUBMIT BUTTON */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  mt: 3,
                  mb: 3,
                  py: 1.5,
                  px: 1,
                  minHeight: 48,
                  bgcolor: "#000",
                  color: "#fff",
                  borderRadius: 0,
                  fontWeight: 700,
                  letterSpacing: { xs: "0.04em", sm: "0.1em" },
                  boxShadow: "none",
                  textTransform: "uppercase",
                  whiteSpace: "normal",
                  "&:hover": {
                    bgcolor: "#222",
                    boxShadow: "none",
                  },
                  "&:disabled": {
                    bgcolor: "#555",
                    color: "#fff",
                  },
                }}
              >
                {loading ? (
                  <>
                    <CircularProgress
                      size={20}
                      color="inherit"
                      sx={{ mr: 1, flexShrink: 0 }}
                    />
                    <Box component="span">
                      CREATING ACCOUNT...
                    </Box>
                  </>
                ) : (
                  "CREATE ACCOUNT"
                )}
              </Button>

              {/* LOGIN LINK */}
              <Typography
                variant="body2"
                align="center"
                color="text.secondary"
                sx={{
                  fontSize: { xs: "0.7rem", sm: "0.75rem" },
                  lineHeight: 1.8,
                  overflowWrap: "anywhere",
                }}
              >
                ALREADY HAVE AN ACCOUNT?{" "}
                <Link
                  component={RouterLink}
                  to="/login"
                  color="inherit"
                  underline="always"
                  sx={{
                    fontWeight: 700,
                    display: "inline-block",
                    ml: 0.5,
                  }}
                >
                  SIGN IN
                </Link>
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}