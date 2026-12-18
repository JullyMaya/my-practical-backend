import { useState } from 'react';
import {
  Box, 
  Button, 
  Checkbox, 
  CircularProgress, 
  CssBaseline, 
  FormControlLabel, 
  Grid, 
  TextField, 
  Typography 
} from '@mui/material';
import { Link, useNavigate} from 'react-router-dom';
import axios from 'axios';



export default function SharpLoginDesign() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  // loading state
  const [loading, setLoading] = useState(false);
  // handle form submission
  const handleLoginSubmit = async (e) => {
    try{
      e.preventDefault();
      setLoading(true);
      // clear previous messages
      setError("");
      setMessage("");
      // validate form fields
      if (!email.trim() || !password.trim()) {
        setError("Both email and password are required.");
        setLoading(false);
        return;
      }
      // payload for the request
      const payload = {
        email: email.trim(),
        password: password.trim(),
      };
      console.log(payload);
      // here you can make an API call to your backend for login, for example:
      let data = await axios.post("https://students-learning-api.onrender.com/api/auth/login", payload);
      console.log(data);
      setMessage("Login successful!");
      setLoading(false);
      localStorage.setItem("user", JSON.stringify(data.data));
      navigate("/");
      // useNavigate("/");

    } catch (error) {
      console.error("An error occurred while logging in.", error);
      setLoading(false);
    }
  }
  return (
    <Grid container component="main" sx={{ height: '100vh' }}>
      <CssBaseline />
      
      {/* Left Column: Visual branding area */}
      <Grid
        item
        xs={false}
        sm={4}
        md={7}
        sx={{
          backgroundImage: 'url(https://unsplash.com)',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#111',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          p: 6,
          color: '#fff',
        }}
      >
        <Typography variant="h3" component="h1" sx={{ fontWeight: 900, letterSpacing: '-0.05em', mb: 1 }}>
          THE ARCHITECT.
        </Typography>
        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', letterSpacing: '0.05em' }}>
          © 2026 INTERNAL NETWORK SYSTEM.
        </Typography>
        {message && (
          <Typography variant="body1" color="success" sx={{ letterSpacing: "0.05em"}}>
            {message}
          </Typography>
        )}
        {error && (
          <Typography variant="body2" color="error" sx={{ letterSpacing: "0.05em"}}>
            {error}
          </Typography>
        )}
      </Grid>

      {/* Right Column: Sharp Login Form */}
      <Grid 
        item 
        xs={12} 
        sm={8} 
        md={5} 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          px: { xs: 4, md: 10 },
          backgroundColor: '#fff'
        }}
      >
        <Box sx={{ maxWidth: 400, width: '100%', mx: 'auto' }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.03em' }}>
            SIGN IN
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Please enter your credentials to access your terminal.
          </Typography>

          {message && (
          <Typography variant="body1" color="success" sx={{ letterSpacing: "0.05em"}}>
            {message}
          </Typography>
        )}
        {error && (
          <Typography variant="body2" color="error" sx={{ letterSpacing: "0.05em"}}>
            {error}
          </Typography>
        )}

          <Box component="form" noValidate onSubmit={handleLoginSubmit}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="EMAIL ADDRESS"
              name="email"
              type="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              InputProps={{ sx: { borderRadius: 0 } }}
              InputLabelProps={{ sx: { letterSpacing: '0.1em', fontSize: '0.75rem' } }}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#000', borderWidth: '1px' },
                  '&:hover fieldset': { borderColor: '#000', borderWidth: '2px' },
                  '&.Mui-focused fieldset': { borderColor: '#000', borderWidth: '2px' },
                }
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="PASSWORD"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              InputProps={{ sx: { borderRadius: 0 } }}
              InputLabelProps={{ sx: { letterSpacing: '0.1em', fontSize: '0.75rem' } }}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#000', borderWidth: '1px' },
                  '&:hover fieldset': { borderColor: '#000', borderWidth: '2px' },
                  '&.Mui-focused fieldset': { borderColor: '#000', borderWidth: '2px' },
                }
              }}
            />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, mb: 3 }}>
              <FormControlLabel
                control={<Checkbox value="remember" color="default" sx={{ '& .MuiSvgIcon-root': { borderRadius: 0 } }} />}
                label={<Typography variant="body2" sx={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>REMEMBER ME</Typography>}
              />
              <Link href="#" variant="body2" color="inherit" sx={{ fontSize: '0.75rem', underline: 'always', letterSpacing: '0.05em' }}>
                FORGOT PASSWORD?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 1,
                mb: 3,
                py: 1.5,
                backgroundColor: '#000',
                color: '#fff',
                borderRadius: 0,
                fontWeight: 700,
                letterSpacing: '0.1em',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#222',
                  boxShadow: 'none',
                },
              }}
            >
             {loading ? (
                <>
                  <CircularProgress size={24} />
                </>
              ) : (
                "ENTER SYSTEM"
              )}
            </Button>

            <Typography variant="body2" 
            align="center" 
            color="text.secondary" 
            sx={{ fontSize: '0.75rem' }}>
              {'DON\'T HAVE AN ACCOUNT? '}
              <Link href="#" color="inherit" sx={{ fontWeight: 700 }}>
                REGISTER
              </Link>
            </Typography>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
}