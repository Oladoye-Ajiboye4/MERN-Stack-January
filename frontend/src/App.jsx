import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import Forms from './Forms'

function App() {
  const endpoint = 'http://localhost:5501/upload'
  const info = 'http://localhost:5501/info'

  const [name, setname] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  
  const [mediaFile, setMediaFile] = useState('')
  const uploadFile = () => {
    const file = mediaFile[0].name
    const data = {
      fileName: file,
      date: new Date().toLocaleDateString()
    }
    console.log(data)
    axios.post(endpoint, data)
    .then((result) => {
      console.log(result)
    })
    .catch((err) => {
      console.log(err)
    })
  }
  const makeRequest = () => {
    axios.get(endpoint)
    .then((result) => {
      console.log(result);
    })
    .catch((err) => {
      console.log(err)
    })
  }
  
  const submitDetails = () => {
    const information = { name, email, password }
    axios.post(info, information)
    .then((result) => {
      console.log(result)
      if (result.status === 201){
        alert('Account created succefully!')
      }
    })
    .catch((err) => {
      console.log(err)
    })
  }
  return (
    <>
      <h1>Frontend and Backend Jollification</h1>
      {/* <button onClick={makeRequest}>Make Request</button>

      <div>
        <input onChange={() => {setname(e.target.value)}} type="text" placeholder='Name' value={name} />
        <input onChange={() => {setemail(e.target.value)}} type="email" placeholder='Email' value={email} />
        <input onChange={() => {setpassword(e.target.value)}} type="password" placeholder='Password' value={password} />
        <button onClick={submitDetails}>Submit</button>
      </div> */}

      <input type="file" onChange={(e) => {setMediaFile(e.target.files)}} />
      <button onClick={uploadFile}>Submit</button>
    </>
  )
}

export default App
