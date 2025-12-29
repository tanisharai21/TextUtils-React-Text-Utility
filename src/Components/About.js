import React, { useState } from 'react'

export default function About(props) {
    //const[myStyle, setmyStyle] = useState({
    //    color: 'black',
     //   backgroundColor: 'white'
   // })
   let myStyle = {
    color: props.mode ==='dark' ? 'white' : '#042743',
    backgroundColor: props.mode ==='dark' ? 'rgb(36 74 104)' : 'white',
    border: '2px solid',
    borderColor: props.mode ==='dark' ? 'white' : 'black'
   }

     
  return (
    <div className='container' style={{color: props.mode ==='dark' ? 'white' : '#042743'}}>
        <h2>About us</h2>
      <div className="accordion" id="accordionExample" >
  <div className="accordion-item">
    <h2 className="accordion-header" style={{color: props.mode==='dark' ? 'white':'#042743'}}>
      <button className="accordion-button" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" >
       <strong>What is Textutils</strong> 
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle} >
        Apart from counting words and characters, TextUtils helps you enhance your text by improving readability and formatting. You can easily convert text to uppercase or lowercase, check grammar, remove extra spaces, and clear the entire text with a single click.

To get started, simply type or paste your content into the text box. The word and character count updates instantly as you edit. TextUtils also supports copying content from other applications, making text editing quick and convenient.

Knowing the word and character count is important when writing essays, articles, reports, or assignments with specific length requirements. TextUtils helps ensure your content stays within the required limits while maintaining clarity and correctness.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
       <strong>Why TextUtils</strong> 
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
       We focus on simplicity, speed, and usability. TextUtils is lightweight, intuitive, and designed to deliver instant results without unnecessary complexity.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
        <strong>Key Features</strong>
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
       <li>Convert text to Uppercase / Lowercase</li> 
       <li>Grammar checking for improved writing quality</li>
       <li>Remove extra spaces from text</li>
       <li>Clear all text with one click</li>
       <li>Real-time word & character count</li>
       <li>Responsive UI using HTML & CSS</li>
       <li>Smooth navigation using React Router</li>
      </div>
    </div>
  </div>
</div>

    </div>
  )
}
