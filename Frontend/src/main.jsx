import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"
import { Toaster } from "react-hot-toast";
import './index.scss'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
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
        </BrowserRouter>
    </StrictMode>
)