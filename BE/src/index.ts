import {WebSocketServer, WebSocket} from 'ws';

const wss = new WebSocketServer({port: 8080});

let userCount = 0;

interface User {
    socket: WebSocket,
    username: string,
    room: string
}

let allSockets: User[] = [];

wss.on("connection", (socket) => {
    userCount++;
    console.log("User Connected # "+userCount);

    socket.on('message', (message) => {
        //@ts-ignore
        
        const parsedMessage = JSON.parse(message);
        console.log(parsedMessage);
        if(parsedMessage.type === 'join') {
            allSockets = allSockets.filter(x => x.socket !== socket);
            allSockets.push({
                socket: socket,
                username: parsedMessage.payload.username,
                room: parsedMessage.payload.roomId,
            })
            socket.send(JSON.stringify(
                {
                    type: 'join',
                    message: `User joined room ${parsedMessage.payload.roomId}`
                }
            ))
        } else if(parsedMessage.type === 'chat') {
            const currUsername = allSockets.find(x => x.socket === socket)?.username;
            const currUserRoom = allSockets.find(x => x.socket === socket)?.room;
            // const currUserRoom = currUser?.room;
            allSockets
                .filter(x => (x.room === currUserRoom && x.socket !== socket))
                .forEach(s => s.socket.send(JSON.stringify(
                    {
                        type: 'chat',
                        sender: currUsername,
                        message: parsedMessage.payload.message
                    }
                )));
        }        
        
    })

    socket.on("disconnect", () => {
        allSockets = allSockets.filter(x => x.socket != socket);
    })

})