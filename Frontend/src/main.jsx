import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"
import { Toaster } from "react-hot-toast";
import './index.scss'
import App from './App.jsx'
import { ThemeProvider } from "./context/ThemeContext.jsx";


createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <ThemeProvider>
                <App />
                <Toaster
                    position="top-right"
                    reverseOrder={false}
                    toastOptions={{
                        style: {
                            fontSize: "15px",
                            padding: "5px 8px",
                            borderRadius: "10px",
                        },
                    }}
                />
                </ThemeProvider>
        </BrowserRouter>
    </StrictMode>
)