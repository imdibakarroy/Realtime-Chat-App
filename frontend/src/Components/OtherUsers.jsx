import React from 'react'
import OtherUser from './OtherUser'
import useGetOtherUsers from '../hooks/useGetOtherUsers'
import { useSelector } from 'react-redux'

function OtherUsers({ users }) {
    useGetOtherUsers()
    const { otherUsers: reduxUsers } = useSelector(store=>store.user);
    const displayUsers = users || reduxUsers;
    if (!reduxUsers || !Array.isArray(reduxUsers)) return;

    return (
        <div className='flex-1 overflow-auto'>
            {
                displayUsers?.map((user)=>{
                    return (
                        <OtherUser key={user._id} user={user}/>
                    )
                })
            }
            
        </div>
    )
}

export default OtherUsers
