import useAuth from '@/state/auth'
import React from 'react'
import UserProfileLoggedIn from './UserProfileLoggedIn';


const UserProfileDisplay = () => {
    const { user, isAuthenticated } = useAuth();
  
    return (
      <>
        <img src="/assets/hero-background.jpeg" alt="User Avatar" className="rounded-full w-11 h-11 object-cover" />
        {user && isAuthenticated ? (
          user.avatar ? (
            <img src={user.avatar} alt="User Avatar"
            className="rounded-full w-20 h-20 object-cover"
             />
          ) : (
            <UserProfileLoggedIn/>
          )
        ) : (
          null
        )}
      </>
    );
  };
  
  export default UserProfileDisplay;
