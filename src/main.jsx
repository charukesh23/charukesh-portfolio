import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Import Tailwind CSS - this ensures PostCSS processes it
import './index.css'

// Import additional styles for custom colors
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)