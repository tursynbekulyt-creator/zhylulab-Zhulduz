import React from 'react';
import {createRoot} from 'react-dom/client';
import {Home} from './components/Home.js';
import {Calculator, Phase, Cards} from './components/Tools.js';
let root;
export function showReactPage(route,props){const el=document.getElementById('reactPage');document.getElementById('app').hidden=true;el.hidden=false;if(!root)root=createRoot(el);root.render(React.createElement(({home:Home,calculator:Calculator,phase:Phase,cards:Cards})[route],props));}
export function hideReactPage(){if(root){root.unmount();root=null;}document.getElementById('reactPage').hidden=true;document.getElementById('app').hidden=false;}
