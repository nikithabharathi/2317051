import { StrictMode, useActionState } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { imageListItemClasses } from '@mui/material';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
useActionState(action => {
  if (action.type === 'navigate') {
    console.log('Navigating to:', action.payload);
  }
});


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
