import React, { HTMLAttributes } from "react";
export default function Card({className="",...props}:HTMLAttributes<HTMLDivElement>){return <div className={`gm-card ${className}`} {...props}/> }