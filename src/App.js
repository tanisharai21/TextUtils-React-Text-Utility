
import { useState } from 'react';
import './App.css';
import About from './Components/About';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import Alert from'./Components/Alert';
import { BrowserRouter, Route, Routes } from "react-router-dom";
function App() {
  const [mode, setMode] = useState('light'); //whether dark mode is enabled or not
  const [alert, setAlert] = useState(null);

  const showAlert = (message,type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    },3000);
  }
  const toggleMode = () => {
    if(mode === 'light'){
      setMode('dark')
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark Mode has been enabled", "success");
      setInterval(() => {
        document.title = "Textutils is Amazing";
      },2000)
      setInterval(() => {
        document.title = "Install Textutils";
      },1500)
    }
    else{
      setMode('light')
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode has been enabled", "success");
    }
    }
  return (
    <>
    <BrowserRouter>
   <Navbar title="TextUtils" aboutText = "About us" mode={mode} toggleMode={toggleMode}/>
   <Alert alert={alert}/>
  
   <div className='container my-3' mode={mode}>
    <Routes>
            <Route path="/about" element={<About mode={mode} />} />
          </Routes>
          <Routes>
            <Route
              path="/"
              element={
                <TextForm
                  showAlert={showAlert}
                  heading="Try TextUtils - Word Counter, character counter, check Grammar"
                  mode={mode}
                />
              }
            />
          </Routes>
   </div>
   </BrowserRouter>
    </>
  );
}

export default App;
