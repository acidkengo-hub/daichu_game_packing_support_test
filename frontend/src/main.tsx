import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { purgeStoredSetDefinitions } from "./setDefinitions";

// iPad に保存されていた古いセット定義を消す（v1.1 からコードの定義だけを使う。変更仕様書 2-6）
purgeStoredSetDefinitions();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);