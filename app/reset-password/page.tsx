"use client";
import Container from '@/components/Layout/Container'
import AppLayout from '@/components/Layout/Index'
import axios from 'axios';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

const ResetPasswordPage = () => {
    const [password, setPassword] = useState('')
    const [code, setCode] = useState(0)
    const apiUrl = 'https://brooke-prono-api-506ff5421a56.herokuapp.com/api/auth/reset-password';
    let validationError = ''
   
    const handlePasswordReset = async () => {  
      if (password && code) {
        try {
          console.log(password)
          const response = await axios.post(apiUrl, { password: password, code: code}, {
            headers: {
              'Content-Type': 'application/json',
            },
          });
    
          console.log('Password reset request sent:', response.data);
          if(response.data.success){
              setCode(0)
              setPassword('')
              toast.success(
                  "Mot de passe réinitialisé avec succès, veuillez vous reconnecter",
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
            
          }
        } catch (error) {
          console.error('Error sending password reset request:', error);
          toast.error(
            "Code invalide",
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
        }
      } else {
        toast.error(
            "Merci de renseigner votre code et le nouveau mot de passe.",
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
      }
    };
  return (
    <AppLayout>
        <Container>
        <div className={`ml-10 lg:w-full h-full flex items-center justify-center`}>
            <div className="m-10 bg-white p-4 sm:p-6 md:p-8 lg:p-10 rounded-lg shadow-lg w-full max-w-md">
                {validationError && (
                <div className="bg-red-100 text-red-700 text-sm font-serif px-5 py-2 rounded-lg my-4">
                    <p>{validationError }</p>
                </div>
                )}
            {/* Add your reset password form fields here */}
                <form method='post' onSubmit={(e) => {
                    e.preventDefault(); // Prevent the default form submission behavior
                    handlePasswordReset(); // Call your function to send the POST request
                    }}
                >
                    <input
                    type="number"
                    name="code"
                    placeholder="Code de réinitialisation"
                    className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
                    value={code}
                    onChange={(e) => setCode(parseInt(e.target.value))}
                    />
                    <input
                    type="password"
                    name="password"
                    placeholder="Nouveau mot de passe"
                    className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
  )
}

export default ResetPasswordPage
