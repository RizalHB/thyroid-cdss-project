import React from "react";
import { Link } from "react-router-dom";

export default function DashboardLayout({children}){

return(

<div style={{fontFamily:"Arial"}}>

<div style={{
background:"#2c3e50",
color:"white",
padding:"15px"
}}>

<h2>Thyroid Cancer CDSS</h2>

</div>

<div style={{
background:"#ecf0f1",
padding:"10px"
}}>

<Link to="/" style={{marginRight:"15px"}}>Prediction</Link>
<Link to="/history" style={{marginRight:"15px"}}>History</Link>
<Link to="/performance">Model Performance</Link>

</div>

<div style={{padding:"20px"}}>

{children}

</div>

</div>

);

}