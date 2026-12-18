import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import type { LottiePlayerElement } from '../types';

export default function PageTransition(){
  const {pathname}=useLocation();
  const reduceMotion=useReducedMotion();
  const [visible,setVisible]=React.useState(false);
  const player=React.useRef<LottiePlayerElement>(null);
  const first=React.useRef(true);
  React.useEffect(()=>{
    if(first.current){first.current=false;return}
    if(reduceMotion)return;
    setVisible(true);
    const timer=window.setTimeout(()=>setVisible(false),850);
    return()=>window.clearTimeout(timer);
  },[pathname,reduceMotion]);
  React.useEffect(()=>{
    if(!visible||!player.current)return;
    const script=document.getElementById('lottie-animation');
    if(!script)return;
    try{player.current.load(JSON.parse(script.textContent||'{}'))}catch(e){console.error('Could not load page transition animation',e)}
  },[visible]);
  return <AnimatePresence>{visible&&!reduceMotion&&<motion.div className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#123b2a]/95 text-white backdrop-blur-sm" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.2}} aria-label="Loading page" role="status"><div className="h-36 w-36"><lottie-player ref={player} autoplay loop speed="1" background="transparent"/></div><p className="mt-2 text-xs font-semibold uppercase tracking-[.24em] text-amber-300">Solstice Universal Links</p></motion.div>}</AnimatePresence>
}
