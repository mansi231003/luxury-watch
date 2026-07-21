
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Intro({onEnter}){

    useGSAP(()=>{
        const tl=gsap.timeline();
        tl.from(".title",{
            opacity:0,
            duration:2,
            delay:1
        })
    },[])
    return(
        <>
        <div className="intro"  style={{ backgroundImage: "url('/window.jpg')" }}>
        <div className="content">
            <div className="subtitle">Cartier</div>
            <div className="content2">
            <div className="title">WATCHES & WONDERS</div>
            <div className="title title2">WATCHMAKER OF SHAPES,MASTER OF CRAFTS</div>
            <div onClick={onEnter} className="arrow-btn"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="white"><path d="M440-800v487L216-537l-56 57 320 320 320-320-56-57-224 224v-487h-80Z"/></svg></div>
            </div>
        </div>
        </div>
        </>
    )
}