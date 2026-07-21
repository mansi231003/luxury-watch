// import logo from './logo.svg';
import './App.css';
import CartierSlider from './CartierSlider';
import Intro from './Intro';
import { useState } from 'react';
import gsap from 'gsap';

function App() {
  const [showSlider, setShowSlider] = useState(false);
     const handleEnter = () => {
     setShowSlider(true);
 
     setTimeout(() => {
       gsap.fromTo(
         ".slider-container",
         {
           x: "100%",
         },
         {
           x: "0%",
           duration: 1.2,
           ease: "power4.out",
         }
       );
     }, 50);
   };
   return (
     <>
     <div className='app'>
     {!showSlider && <Intro onEnter={handleEnter} />}
 
       {showSlider && (
         <div className="slider-container">
           <CartierSlider/>
         </div>
       )}
     </div>
     </>
   );
}

export default App;
