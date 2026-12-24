import "./i18n";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router";
import { ScrollToTop, ThemeProvider } from "@/components";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <ThemeProvider>
          <BrowserRouter>
              <ScrollToTop />
              <App />
          </BrowserRouter>
      </ThemeProvider>
  </StrictMode>,
)
