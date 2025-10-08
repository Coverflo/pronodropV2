"use client";
import Container from '@/components/Layout/Container';
import AppLayout from '@/components/Layout/Index';
import axios from 'axios';
import React, { useState } from 'react';
import { toast } from 'react-toastify';


const PasswordReset = () => {
  const [email, setEmail] = useState('')
  const apiUrl = 'https://brooke-prono-api-506ff5421a56.herokuapp.com/api/auth/forgot-password';
 
  const handlePasswordReset = async () => {  
    if (email) {
      try {
        console.log(email)
        const response = await axios.post(apiUrl, { email: email }, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
  
        console.log('Password reset request sent:', response.data);
        if(response.data.success){
            setEmail('')
            toast.success(
                "Demande envoyée avec succès, veuillez consulter vos mails",
                {
                  position: "top-center",
                  autoClose: 3000,
                  hideProgressBar: true,
                  closeOnClick: true,
                  pauseOnHover: true,
                  draggable: true,
                  progress: undefined,
                }
              );
              window.location.href = "/reset-password"
        }
      } catch (error) {
        console.error('Error sending password reset request:', error);
      }
    } else {
      console.error('Email is not defined or empty');
    }
  };
  
  // Add your password reset form here
  return (
    <AppLayout>
        <Container>
        <div className={`ml-10 lg:w-full h-full flex items-center justify-center`}>
            <div className="m-10 bg-white p-4 sm:p-6 md:p-8 lg:p-10 rounded-lg shadow-lg w-full max-w-md">
            {/* Add your reset password form fields here */}
                <form method='post' onSubmit={(e) => {
                    e.preventDefault(); // Prevent the default form submission behavior
                    handlePasswordReset(); // Call your function to send the POST request
                    }}
                >
                    <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                    <button
                    type="submit"
                    className="bg-primary text-white font-semibold px-4 py-2 rounded-full hover:bg-primary-dark"
                    >
                    Envoyer
                    </button>
                </form>
            </div>
        </div>
        </Container>
    </AppLayout>
  );
};

export default PasswordReset;
