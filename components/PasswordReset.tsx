import React, { useState } from 'react';


const PasswordResetModal = ({ isOpen, onClose ,handlePasswordReset }: any) => {
    const [email, setEmail] = useState('')
    
  // Add your password reset form here
  return (
    <div className={`fixed top-0 left-0 w-[70%] ml-10 lg:w-full h-full flex items-center justify-center ${isOpen ? 'block' : 'hidden'}`}>
    <div className="modal-content bg-white p-4 sm:p-6 md:p-8 lg:p-10 rounded-lg shadow-lg w-full max-w-md">
      <button className="close-button absolute top-2 right-2 text-gray-600 hover:text-gray-800" onClick={onClose}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      {/* Add your reset password form fields here */}
      <form>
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
          onClick={(e)=>{
            e.preventDefault;
            handlePasswordReset()
          }}
        >
          Envoyer
        </button>
      </form>
    </div>
  </div>
  
  );
};

export default PasswordResetModal;
