import React from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {Shell} from './components/Shell.js';
import './styles/base.css';
import './styles/theme.css';
const root=createRoot(document.getElementById('root'));
flushSync(()=>root.render(React.createElement(Shell)));
import('./course.js');
