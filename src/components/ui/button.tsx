import React, { ButtonHTMLAttributes, useRef } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary"|"secondary"|"ghost"|"danger"; magnetic?: boolean; loading?: boolean };
export default function Button({variant="primary",magnetic=false,loading=false,disabled,className="",children,onPointerMove,onPointerLeave,...props}:Props){
 const ref=useRef<HTMLButtonElement>(null);
 const move=(e:React.PointerEvent<HTMLButtonElement>)=>{if(magnetic&&ref.current&&e.pointerType==="mouse"){const r=ref.current.getBoundingClientRect();ref.current.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.08}px,${(e.clientY-r.top-r.height/2)*.12}px)`;}onPointerMove?.(e)};
 const leave=(e:React.PointerEvent<HTMLButtonElement>)=>{if(ref.current)ref.current.style.transform="";onPointerLeave?.(e)};
 return <button ref={ref} disabled={disabled||loading} className={`gm-button gm-button--${variant} ${className}`} onPointerMove={move} onPointerLeave={leave} {...props}>{loading&&<span className="gm-spinner" aria-hidden/>}{children}</button>;
}