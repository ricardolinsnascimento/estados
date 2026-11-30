// createRoot cria a raiz React dentro do elemento HTML com id="root".
// StrictMode ajuda a identificar possíveis problemas durante o desenvolvimento.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Importa os estilos globais.
import "./index.css";

// Importa o componente principal da aplicação.
import App from "./App.jsx";

// Localiza o elemento root no index.html e renderiza a aplicação React nele.
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
