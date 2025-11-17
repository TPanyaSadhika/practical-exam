import React from "react"; 
import Header from "./Header"; 
import Sidebar from "./Sidebar"; 
import Footer from "./Footer"; 
import SmallBox from "./SmallBox"; 
import MainContent from "./MainContent"; 
 
function Grid() { 
  return ( 
    <div class="parent"> 
        <div class="header">Header</div> 
         
        
        <div class="small-boxes"> 
            <div class="small-box1">Small box</div> 
            <div class="small-box2">Small box</div> 
            <div class="small-box3">Small box</div> 
        </div> 
         
        <div class="sidebar">Sidebar</div> 
        <div class="main-content">MainContent</div> 
        <div class="footer">Footer</div> 
    </div> 
  ); 
} 
 
export default Grid;
