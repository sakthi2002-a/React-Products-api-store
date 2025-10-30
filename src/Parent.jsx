// props:
// ! prop stands for property.
// ! If you want to send the data from one component to another component will be using props.
// ! props are Uni-directional.
// !props are immutable.


// ! how to use 'this' keyword in react.
// !using function - Undefined
//? rfce

// import React from "react";
// import Child from "./Child";

// const Parent =()=>{
//     let str="smith";
//     return (<div>Parent
//         <Child str={str}/>

//     </div>);
// };
// export default Parent;
//? ------------------------------------------------------------
// import React from 'react';

// const Parent=()=>{
//     console.log(this);

//     return(
//         <div>Parent</div>
//     )
// }
// export default Parent
// ?---------------------------------------------

// ! using Classbased component-point the current class object.
// ? rcc

// import React, { Component } from 'react'
// import Child from './child'

// export default class Parent extends Component {
//   render() {
//     let str="smith";
//     let age=20;
//     return (
//       <div>
//         <Child str={str} age={age}/>
//       </div>
//     )
//   }
// }


// ! Functional based component
//! sending datas (primitive and nonprimitive)

// import React from "react";
// import Child from "./Child";


// const Parent=()=> {
//     let str='smith';
//     let age=23;
//     let num=80n;
//     let bool=true;
//     let obj={
//         subject:'web',
//         Gender:'male'
//     }
//     let arr=['html','css','js','react','java']
//     function fun(){
//         console.log('this is an react')
//     }
//   return (

//     <div>Parent
//         <Child 
//         str ={str}
//         age={age} 
//         num={num} 
//         bool={bool}
//         obj={obj}
//         arr={arr}
//         fun={fun}
//         />
//     </div>
//   )
// };

// export default Parent

// ! default prop

// import React from 'react'
// import Child from './Child'

// const Parent=() =>{
//     let obj={
//         name:'sakthi',
//         age:'20'
//     }
//   return (
//     <div>Parent
//     <Child { ...obj}/></div>
//   )
// }

// export default Parent

// !----------------------------------------------------------
// ! Task

// import React from 'react'
// import Child from './Child'
// import './App'

// const Parent=() =>{
    
// let arr=[
//     { sno:1,ename:"smith",age:20},
//     {sno:2,ename:"ajith",age:22},
//     {sno:3,ename:"jhon",age:23},
//     {sno:4,ename:"king",age:25},
//     {sno:5,ename:"smith",age:24},
//     {sno:6,ename:"sanjay",age:22}]
//   return (
//     <div><Child arr={arr}/></div>
//   )
// }

// export default Parent

// !-------------------------------------------Task-2--------------------------------------------------------


import React from 'react'
import Child from './Child'
import Obj from './Obj.json'
import './App.css'


const Parent=()=> {
    let temp=Obj;
  return (
    <div>
        <Child temp={temp}/>
    </div>
  )
}

export default Parent