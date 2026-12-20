'use strict';
const button=document.querySelector('button.theme');
if(button){
 const key='ov-apps-theme';
 let stored=null;
 try{stored=localStorage.getItem(key);}catch{}
 let theme=stored==='light'?'light':'dark';
 const paint=()=>{
   document.documentElement.dataset.theme=theme;
   button.textContent=theme==='dark'?'Use light theme':'Use dark theme';
 };
 paint();button.hidden=false;
 button.addEventListener('click',()=>{
   theme=theme==='dark'?'light':'dark';paint();
   try{localStorage.setItem(key,theme);}catch{}
 });
}
