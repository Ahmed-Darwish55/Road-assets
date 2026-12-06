import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "@/app/App";
import { PreferencesProvider } from "@/app/PreferencesProvider";
import { env } from "@/config/env";
import "@/styles/index.css";

const root = createRoot(document.getElementById("root")!);

/*
 * A document's file is missing, so the server answered with the app itself. Inside the viewer's frame that would
 * draw the whole hub again (and again, one frame inside the other). Show a plain notice instead.
 */
const missingDocument = window.self !== window.top && location.pathname.startsWith(env.pagesBase + "/");

root.render(
  missingDocument ? (
    <p style={{ font: "16px system-ui, sans-serif", textAlign: "center", padding: "48px 16px", opacity: 0.75 }} dir="rtl">
      ملف هذه الوثيقة غير موجود على الخادم: <code dir="ltr">{location.pathname}</code>
    </p>
  ) : (
    <StrictMode>
      <BrowserRouter>
        <PreferencesProvider><App /></PreferencesProvider>
      </BrowserRouter>
    </StrictMode>
  ),
);
