import { createBrowserRouter, RouterProvider } from "react-router-dom"
import HomePage from "./Components/Homepage"
import Login from "./Components/Login"
import Signup from "./Components/Signup"
import { useEffect} from "react"
import { useDispatch, useSelector } from "react-redux"
import { io } from "socket.io-client"
import { setOnlineUsers } from "./redux/userSlice"
import { setSocket } from "./redux/socketSlice"

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/signup",
    element: <Signup />
  }
])
function App() {
  const { authUser } = useSelector(store => store.user);
   const {socket} = useSelector(store=>store.socket);
  const dispatch = useDispatch();
  // const socketRef = useRef(null);

  useEffect(()=>{
    if(authUser){
      const socketio = io(`http://localhost:8080`, {
          query:{
            userId:authUser._id
          }
      });
      dispatch(setSocket(socketio));

      socketio?.on('getOnlineUsers', (onlineUsers)=>{
        dispatch(setOnlineUsers(onlineUsers))
      });
      return () => socketio.close();
    }else{
      if(socket){
        socket.close();
        dispatch(setSocket(null));
      }
    }

  },[authUser]);


  return (
    <div className="flex items-center justify-center h-screen p-4">
      <RouterProvider router={router} />
    </div>
  )
}

export default App


