import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import './styles/home.css';
import './styles/lesson.css';
import './styles/celebration.css';
import './styles/tabs.css';
import './styles/phase6.css';
import './styles/reaper.css';
import App from './App';

// React 앱을 index.html의 #root 요소에 연결합니다.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
