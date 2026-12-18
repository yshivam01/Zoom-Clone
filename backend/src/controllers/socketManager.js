import { connections } from "mongoose";
import{Server} from "socket.io";

let connection={}
let messages={}
let timeOnline={}



 export const connectToSocket=(server)=>{
    const io = new Server(server,{
        cors:{
            origin:"*",
            methods:["GET","POST"],
            allowedHeaders:["*"],
            credentials:true
        }
    });

    io.on("connection",(socket)=>{
        //JSON ROOM

        socket.on("join-call",(path)=>{
            if(connections[path] === undefined){
                connections[path]=[]

            }
            connections[path].push(socket.id)

            timeOnline[socket.id] = new Date();

            //connections[path].foeEach(elem =>{
                //io.to(elem)})
              
                for (let a=0; a< connections[path].length;i++){
                    io.to(connections[path][a]).emit("user-joined",socket.id,connectToSocket[path])
                }

                if (messages[path]!==undefined){
                    for(let a=0;a<messages[path].length;++a){
                        io.to(socket.id).emit("chat-message",messages[path][a]['data'],
                            messages[path][a]['sender'],messages[path][a]['socket-id-sender']
                        )
                    }
                }

            })
        

        socket.on("signal",(_toId,message)=>{
            io.to(told).emit("signal",socket.id,message);
        })

        socket.on("chat-message",(data,sender)=>{

           const [matchingRoom,found] = Object.entries(connections)
           .reduce(([room,isFound],[roomKey,roomValue])=>{

            if(!isFound && roomValue.includes(socket.id)){
                return[roomKey ,true];
            }
              return[room,isFound];

        },['',false]);

        if(found===true){
            if(messages[matchingRoom]===undefined){
                messages[matchingRoom] = []
            }

            messages[matchingRoom].push({'sender':sender,"data":data,"socket-id-sender"://socket.id
                console.log("message",Key,":",sender,data)

              [matchingRoom].forEach((elem)=>{
                io.to(elem).emit("chat-message",data,sender,socket.id)
              })
             }
            )}
           })
    

        socket.on("disconnect",()=>{

            var diffTime = Math.abs(timeOnline[socket.id]-new Date())

            var key

            for(const[k,v] of JSON.parse(JSON.stringify(Object.entries(connections)))){

                for(let a=0;a<v.length;++a){
                    if(v[a]===socket.id){
                        key = k

                        for(let a=0; a<connections[key].length;++a){
                            io.to(connections[key][a]).emit('user-left',socket.id)
                        }
                        var index = connections[key].indexof(socket.id)

                        connections[key].splice(index,1)

                        if(connections[key].length===0){
                            delete connections[key]
                        }
                    }
                }
            }

        })
    })
}

//export  default connectToSocket;

/*import { Server } from "socket.io";

//let connections = {};
let messages = {};
let timeOnline = {};

export const connectToSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  io.on("connection", (socket) => {

    // JOIN ROOM
    socket.on("join-call", (path) => {
      if (!connections[path]) connections[path] = [];

      connections[path].push(socket.id);
      timeOnline[socket.id] = new Date();

      // Notify others
      connections[path].forEach(id => {
        io.to(id).emit("user-joined", socket.id, connections[path]);
      });

      // Send previous messages
      if (messages[path]) {
        messages[path].forEach(msg => {
          io.to(socket.id).emit(
            "chat-message",
            msg.data,

            msg.sender,
            msg.socketId
          );
        });
      }
    });

    // SIGNAL (WebRTC)
    socket.on("signal", (toId, message) => {
      io.to(toId).emit("signal", socket.id, message);
    });

    // CHAT MESSAGE
    socket.on("chat-message", (data, sender) => {
      let room = null;

      for (const [key, value] of Object.entries(connections)) {
        if (value.includes(socket.id)) {
          room = key;
          break;
        }
      }

      if (!room) return;

      if (!messages[room]) messages[room] = [];

      messages[room].push({
        sender,
        data,
        socketId: socket.id
      });

      console.log("message", room, sender, data);

      connections[room].forEach(id => {
        io.to(id).emit("chat-message", data, sender, socket.id);
      });
    });

    // DISCONNECT
    socket.on("disconnect", () => {
      const onlineTime =
        new Date().getTime() - timeOnline[socket.id]?.getTime();

      console.log("User online for:", onlineTime, "ms");

      for (const [key, value] of Object.entries(connections)) {
        const index = value.indexOf(socket.id);
        if (index !== -1) {
          value.splice(index, 1);

          value.forEach(id => {
            io.to(id).emit("user-left", socket.id);
          });

          if (value.length === 0) delete connections[key];
          break;
        }
      }

      delete timeOnline[socket.id];
    });
  });
};
*/