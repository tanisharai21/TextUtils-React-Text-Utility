import React, {useState} from 'react'


export default function TextForm(props) {

    const handleUpClick = () =>{
        //console.log("uppercase was clicked"+ text);
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to UpperCase", "Success");
    }
    const handleloClick = () =>{
    //console.log("lowerCase was clicked"+ text);
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to LowerCase", "Success");
    }
    const handleClearClick = () =>{
        //console.log("Cleared"+ text);
        let newText = "";
        setText(newText);
        props.showAlert("Cleared", "Success");
    }
    
     const handleOnChange = (event) =>{
        console.log("On change");
        setText(event.target.value)
    }

     const handleRemoveSpaceClick = (event) =>{
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "))
        props.showAlert("Removed spaces", "Success");
    }
    

    const [results, setResults] = useState([]);
    async function handlecheckGrammarClick() {
    const response = await fetch("https://api.languagetool.org/v2/check", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        text,
        language: "en-US"
      })
    });

    const data = await response.json();
    setResults(data.matches);
  }
    const[text, setText] = useState('')

  return (
    <>
    <div className='container' style={{color: props.mode==='dark' ? 'white':'#042743'}}>
        <h1 className='mb-2'>{props.heading}</h1>
        <div className="mb-3">
            <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark' ? 'grey':'white', color: props.mode==='dark' ? 'white':'#042743'}} id="myBox" rows="8"></textarea>
        </div>
        <button disabled = {text.length===0} className='btn btn-primary mx-1 my-1' onClick={handleUpClick}>Convert to UpperCase</button>
        <button disabled = {text.length===0} className='btn btn-primary mx-2 my-1' onClick={handleloClick}>Convert to LowerCase</button>
        <button  disabled = {text.length===0} className='btn btn-primary mx-2 my-1' onClick={handlecheckGrammarClick}>Check Grammar</button>
        <button disabled = {text.length===0} className='btn btn-primary mx-2 my-1' onClick={handleRemoveSpaceClick}>Remove Extra Spaces</button>
        <button disabled = {text.length===0} className='btn btn-primary mx-2 my-1' onClick={handleClearClick}>Clear</button>
        
    </div>
    <div className='container my-3' style={{color: props.mode==='dark' ? 'white':'#042743'}}>
        <h1>Your Text Summary</h1>
        <p>{text.trim().split(/\s+/).filter(Boolean).length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} Minutes to read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Nothing to preview"}</p>
    </div>
    </>
  )
}
