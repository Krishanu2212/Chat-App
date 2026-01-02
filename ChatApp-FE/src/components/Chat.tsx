import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';

export const Chat = (props) => {
  const inputRef = useRef();
  const wsRef = props.ref;
  const navigate = useNavigate();
  const messages = props.messages;
  const setMessages = props.setMessages;

  

  const sendMessage = () => {
    const sendMsg = inputRef.current.value;
    if(sendMsg.length > 0) {
      setMessages(m => [...m, {owner: 'You', message: sendMsg}])


      wsRef.current.send(
        JSON.stringify({
          "type": "chat",
          "payload": {
            "message": sendMsg
          }
        })
      );
      inputRef.current.value = "";
      window.scrollTo(0);
    }
  }
  

  return (
    <>
      <div>
        <div className='p-4 border-b-2 border-gray-400'><button className='bg-purple-600 text-white p-2 cursor-pointer rounded-2xl flex items-center' onClick={() => navigate('/')}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>
                Change Room
            </button>
        </div>
        <div className=''>
          <div className='text-white text-xl justify-self-center m-4'>Chats</div>
          
          {messages.map((message) => (
            <div className="w-full px-6 py-2">
              <div className={message.owner === 'You' ? "justify-self-end" : "justify-self-start"}>
                <div className='text-gray-400 text-sm'>{message.owner}:</div>
                <div className='bg-white text-lg rounded-lg w-fit p-2'>{message.message}</div>
              </div>
            </div>
          ))}
        </div>
        <div className='w-full flex p-2 gap-2'>
          <input ref={inputRef} type="text" className='bg-white flex-1 p-4 rounded-3xl'/>
          <button className='bg-purple-600 text-white p-4 cursor-pointer rounded-3xl' onClick={sendMessage}>Send Message</button>
        </div>
      </div>
    </>
  )
}