import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { BASE_NAME } from "./constants/routes";
import AuthRoute from "./context/AuthRoute";
import UserContextProvider from "./context/UserContextProvider";
import LoginPage from "./features/auth/LoginPage";
import CaseEditorPage from "./features/case-editor/CaseEditorPage";

const theme = createTheme({
  typography: {
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      "Oxygen",
      "Ubuntu",
      "Cantarell",
      '"Fira Sans"',
      '"Droid Sans"',
      '"Helvetica Neue"',
      "sans-serif",
    ].join(","),
  },
  shape: {
    borderRadius: 8,
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UserContextProvider>
        <BrowserRouter basename={BASE_NAME}>
          <Routes>
            <Route path="/home" element={<AuthRoute type="private" />}>
              <Route index element={<CaseEditorPage />} />
            </Route>
            <Route path="/" element={<AuthRoute type="public" />}>
              <Route index element={<LoginPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </UserContextProvider>
    </ThemeProvider>
  );
}

export default App;
