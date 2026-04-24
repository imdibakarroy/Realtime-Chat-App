import React, { useEffect } from 'react'
import SendInput from './SendInput'
import Messages from './messages'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser } from '../redux/userSlice';

function MessageContainer() {
  const { selectedUser, authUser, onlineUsers } = useSelector(store => store.user);
  const dispatch = useDispatch();
  useEffect(() => {
    return () => dispatch(setSelectedUser(null));
  }, [])

   const isOnline = onlineUsers?.includes(selectedUser?._id);
  return (
    <>
      {
        selectedUser !== null ? (
          <div className='md:min-w-[550px] flex flex-col h-full '>
            <div className='flex items-center gap-2 px-4 py-2 mb-2 text-white bg-zinc-800'>
              <div className={`avatar ${isOnline ? 'avatar-online' : ''}`}>
                <div className="w-12 rounded-full">
                  <img src={selectedUser?.profilePhoto} alt='userprofile' />
                </div>
              </div>

              <div className="flex flex-col flex-1">
                <div className="flex justify-between gap-2 ">
                  <p>{selectedUser?.fullName}</p>
                </div>
              </div>
            </div >
            <div className='flex-1 overflow-y-auto'>
              <Messages />
            </div>
            <SendInput />
          </div>
        ) : (
          <div className='md:min-w-[550px] flex flex-col h-full justify-center items-center'>
            <h1 className='text-3xl font-bold text-white'>Hi, {authUser?.fullName}</h1>
            <h2 className='text-2xl text-white'>Let's Start Conversation</h2>
            <p className='mt-3 text-lg text-white'>Say hello and let the chat begin</p>
          </div>

        )
      }
    </>
  )
}

export default MessageContainer