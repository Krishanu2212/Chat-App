import { useEffect, useRef, useState } from 'react'
import './App.css'
import { Dashboard } from './components/Dashboard'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { JoinRoom } from './components/JoinRoom'
import { Chat } from './components/Chat'


function App() {
  const wsRef = useRef();
  const [messages, setMessages] = useState([]);


  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    wsRef.current = ws;
    console.log("User Connected!");

    ws.onmessage = (ev) => {
      let parsedMessage = JSON.parse(ev.data);
      if(parsedMessage.type === 'join') alert(parsedMessage.message);
      if(parsedMessage.type === 'chat') setMessages(m => [...m, {owner: parsedMessage.sender, message: parsedMessage.message}]);
    }
  }, [])

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Dashboard/>}>
            <Route path='/' element={<JoinRoom ref={wsRef} setMessages={setMessages}/>}></Route>
            <Route path='/chat' element={<Chat ref={wsRef} messages={messages} setMessages={setMessages}/>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
