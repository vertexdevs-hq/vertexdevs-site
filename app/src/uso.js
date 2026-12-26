import {useEffect,useRef,useState} from 'react';
export const calmo=()=>typeof window!=='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
// passo de uma demonstração em laço, só enquanto está na tela
export function useLaco(n,ms){const ref=useRef(null),[p,set]=useState(0);
 useEffect(()=>{if(calmo()){set(n-1);return}let t;const o=new IntersectionObserver(([e])=>{clearInterval(t);if(e.isIntersecting)t=setInterval(()=>set(x=>(x+1)%n),ms)},{threshold:.3});o.observe(ref.current);return()=>{clearInterval(t);o.disconnect()}},[n,ms]);return [ref,p]}
// progresso 0..1 de uma seção presa na rolagem
export function useRolagem(ref,f){const g=useRef(f);g.current=f;useEffect(()=>{let r=0;const c=()=>{r=0;const b=ref.current.getBoundingClientRect();g.current(Math.max(0,Math.min(1,-b.top/Math.max(1,b.height-innerHeight))),b)},s=()=>{r||=requestAnimationFrame(c)};addEventListener('scroll',s,{passive:true});addEventListener('resize',s);c();return()=>{removeEventListener('scroll',s);removeEventListener('resize',s);cancelAnimationFrame(r)}},[ref])}
