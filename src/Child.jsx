// import React from 'react'

// const Child=(prop) => {
//     // prop.str="smith";
//     console.log(this);
//   return (
//     <div>child
//     <h1>Ename:{prop.str}</h1>
//     </div>
//   )
// }

// export default Child;
// ? --------------------------------------------------
// ! recieve data from parent to child using Classbased component.

// import React, { Component } from 'react'

// export default class Child extends Component {
//   render() {
//     let exp = this.props.str;
//     let e1=this.props.age;
//     console.log(exp);
//     return (
//       <div>
//         <h1>Ename:{exp} <br />
//          age:{e1}</h1>
//       </div>
//     )
//   }
// }

// ! Functional based component
//!  recieving datas from parent component via prop.


// import React from 'react'

// const Child=(prop) =>{
//     let ename=prop.str;
//     let age=prop.age;
//     let num=prop.num;
//     let ishedev=prop.bool;
//     let {subject,Gender}=prop.obj;
//     let arr1=prop.arr;
//     let fun1=prop.fun;

//   return (
//     <div>child
//     <h1>ename :{ename} </h1>
//     <h1>Age :{age}</h1>
//     <h1>Number :{Number(num)}</h1>
//     <h1>Is he dev :{ishedev?'true':'false'}</h1>
//     <h1>Subject :{subject}</h1>
//     <h1>Gender :{Gender}</h1>
//     <ol>
//         {arr1.map((element,index)=>{
//             return <li key={index}>
//                 {element}
//             </li>
//         })}
//         </ol>
//         <button onClick={fun1}>Click me</button>
        
//     </div>
//   )
// };

// export default Child

// ! default prop
// When the property is not available 

// ? new version of default props
// import React from 'react'

// const Child=({ename='smith',age=23}) =>{
//     // console.log(prop)
//   return (
//     <div>child
  
//         <h1>Ename:{ename}</h1>
//         <h1>Age : {age}</h1></div>
        
//   )
// }

// export default Child

// ! default old version
// ! When the propertity is not avaliable from  the parent component default property should get execute.

// Child.defaultProps ={
//     str:"david"
// }


// !----------------------------------------------------------
// ! Task

// import React from 'react'
// import Child1 from './Child1'

// const Child=(prop)=> {
//     let arr1=prop.arr;
//   return (
   
    
//         <table>
//             <thead>
//                 <tr>
//                     <td>Sno</td>
//                     <td>Empname</td>
//                     <td>Age</td>
//                 </tr>
//             </thead>
//             <tbody>
//                {
//                 arr1.map((element)=>{
//                     return <Child1 {...element}/>
//                 })
//                }
              
//             </tbody>
//         </table>
    
//   )
// }

// export default Child

// !----------------------------------------------------------
import React from 'react'

const Child=(prop)=> {
    let det=prop.temp;
    console.log(det)
  return (
    <div id="box1">
       {
        det.map((element,index)=>{
            return <div id="div2" key={index}>
              
                <p id='cat'><b>Category : </b>{element.category}</p>
                <p id='des'><b>Description : </b>{element.description}</p>
                <p id='id'><b>Id : </b>{element.id}</p>
               <b>Image : </b><img src={element.image} alt="ds" height={200}/>
                <p id='price'><b>Price : </b>{element.price}$</p>
               

            </div>
        })
       }
    </div>
  )
}

export default Child