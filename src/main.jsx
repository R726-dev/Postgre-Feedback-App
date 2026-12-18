import React from 'react'
import ReactDOM from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import './index.css'
import FeedApp from './feedback-app.jsx'
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter basename='/Feedback-App'>
     <FeedApp />
  </BrowserRouter>
)