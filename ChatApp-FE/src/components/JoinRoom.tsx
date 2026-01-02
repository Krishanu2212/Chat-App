import { useRef } from "react"
import { useNavigate } from "react-router-dom";

export const JoinRoom = (props) => {

    const inputRef = useRef<HTMLInputElement>([]);
    const navigate = useNavigate();
    const setMessages = props.setMessages;

    const joinRoom = () => {

        const username = inputRef.current[0].value;
        const roomId = inputRef.current[1].value;
        console.log(props.ref.current);

        if(username && roomId) {
            props.ref.current.send(JSON.stringify({
                "type": "join",
                "payload": {
                    "username": username,
                    "roomId": roomId
                }
            }))
            setMessages([]);
            navigate('/chat');
        }
    }

    return (
        <div className="flex flex-col">
            <span className="text-white mx-4 mt-4">Username:</span>
            <input ref={el => inputRef.current[0] = el} className="bg-gray-300 rounded-md p-4 mx-4" type="text" placeholder="Enter Username..."/>
            <span className="text-white mx-4 mt-4">Room Name:</span>
            <input ref={el => inputRef.current[1] = el} className="bg-gray-300 rounded-md p-4 mx-4" type="text" placeholder="Enter Room Name..."/>
            <button className="text-white bg-purple-600 rounded-sm p-4 m-4 cursor-pointer" onClick={joinRoom}>Join Room</button>
        </div>
    )

}