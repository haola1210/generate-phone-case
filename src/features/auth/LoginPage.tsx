import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useUserContext } from "../../context/UserContext";
import { DEV_TEST_CODE, validateAccessCode } from "./validateCode";

const ERROR_HIDE_DELAY_MS = 2500;

function LoginPage() {
  const [code, setCode] = useState(DEV_TEST_CODE);
  const [isError, setIsError] = useState(false);
  const { login } = useUserContext();

  const isFilled = code.trim().length > 0;

  useEffect(() => {
    if (!isError) return;
    const timer = window.setTimeout(
      () => setIsError(false),
      ERROR_HIDE_DELAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [isError]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validUser = validateAccessCode(code.trim());
    setCode("");

    if (!validUser) {
      setIsError(true);
      return;
    }

    login(validUser);
  };

  const handleCodeChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCode(event.target.value);
    if (isError) {
      setIsError(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f5f7fa",
        p: 2,
      }}
    >
      <Card
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 420,
          borderRadius: 3,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LockOutlinedIcon fontSize="small" />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={600}>
                Phone Case Generator
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Enter your access code to continue
              </Typography>
            </Box>
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            autoComplete="off"
            sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              id="access-code"
              label="Access Code"
              variant="outlined"
              required
              fullWidth
              size="small"
              placeholder="Please enter code"
              value={code}
              onChange={handleCodeChange}
              error={isError}
              autoFocus
            />

            {isError && (
              <Alert severity="error" sx={{ py: 0.5 }}>
                Invalid code!
              </Alert>
            )}

            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="medium"
              fullWidth
              disabled={!isFilled}
            >
              Login
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography variant="body2" color="text.secondary" textAlign="center">
            Want to use this tool?{" "}
            <Box component="strong" color="text.primary">
              Contact me at Zalo 0906732396
            </Box>{" "}
            <Box component="em">or just hack it</Box>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

export default LoginPage;
