import React from 'react';
import {chapters} from '../data/chapters.js';
export const h=React.createElement;
export function Nav({route,icon,label}){return h('button',{className:'nav','data-nav':route},h('span',null,icon),label)}
const nav=(route,icon,label)=>h(Nav,{key:route,route,icon,label});
export function Shell(){return h(React.Fragment,null,
 h('div',{className:'shell'},h('aside',{className:'side',id:'side'},
 h('div',{className:'brand'},h('div',{className:'logo'},'✳'),h('div',null,h('strong',null,'Жылу',h('span',null,'Lab')),h('small',null,'ҒЫЛЫМДЫ ЗЕРТТЕ'))),
 h('div',{className:'navlabel'},'БІЛІМ АЛУ'),nav('home','⌂','Басты бет'),
 h('div',{className:'navlabel'},'II БӨЛІМ / 4 ТАРАУ'),h('div',{id:'chapterNav'},chapters.map(c=>nav('chapter-'+c.n,String(c.n).padStart(2,'0'),c.title))),
 h('div',{className:'navlabel'},'ТӘЖІРИБЕ ЖӘНЕ ОЙЫН'),nav('lab','⚗','Виртуалды зертхана'),nav('phase','◉','Заттың күйлері'),nav('calculator','∑','Есеп калькуляторы'),nav('game','✦','Ойындар'),nav('cards','▱','Жаттау карталары'),nav('quiz','✓','Білімді тексеру'),nav('formulas','ƒ','Формулалар'),nav('teacher','▤','Мұғалімге'),
 h('div',{className:'sidebottom'},h('div',{className:'sideprogress'},h('div',{className:'progressheading'},h('b',null,'Менің прогресім'),h('span',{id:'progressText'},'0%')),h('div',{className:'track'},h('div',{className:'fill',id:'progressFill',style:{width:'0%'}})),h('p',{id:'progressCount'})))),
 h('main',{className:'main'},h('header',{className:'top'},h('div',{className:'top-left'},h('button',{className:'menu',id:'menu','aria-label':'Мәзір'},'☰'),h('div',{className:'crumb',id:'crumb'},'Жылу физикасы / Басты бет')),h('div',{className:'topright'},h('input',{className:'search',id:'search',placeholder:'⌕  Тақырып іздеу','aria-label':'Тақырып іздеу'}),h('button',{className:'btn small soft','data-nav':'teacher'},'Мұғалімге'))),h('div',{className:'content'},h('div',{id:'reactPage',hidden:true}),h('div',{id:'app'})))),h('div',{id:'toast',className:'toast hidden',role:'status'}))}
