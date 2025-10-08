"use client";
import Container from '@/components/Layout/Container';
import AppLayout from '@/components/Layout/Index'
import useAuth from '@/state/auth';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import React, { SyntheticEvent, useRef, useState } from 'react'
import { BiSolidPencil } from "react-icons/bi";
import { simpleUpload } from "@/helpers/aws";
import { getRandomFileName } from '@/helpers';
import axios from 'axios';
import { toast } from 'react-toastify';

const MyProfile = () => {
  
  const {user, isAuthenticated} = useAuth()
  const [formData, setFormData] = useState({
    nom: '',
    username: '',
    photo: '',
    prenoms: '',
    adresse: '',
  });
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const apiUrl = 'https://brooke-prono-api-506ff5421a56.herokuapp.com/api/users/me'

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const fileName = getRandomFileName(file.name);
      const uploadResult = await simpleUpload(
        file,
        fileName
        //setProgress
      );
      if(uploadResult.Location){
          const data = formData
          data.photo = uploadResult.Location
          setFormData(data)
      }
      setIsUploading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData:any) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit =  async(e: SyntheticEvent) => {
    e.preventDefault();
    console.log(formData)
    const response = await axios.put(apiUrl, {
      username: formData.username,
      lastName: formData.nom,
      firstName: formData.prenoms,
      avatar: formData.photo,
      address: formData.adresse
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
    if(response.data.success){
      toast.success(
        "Profil mis à jour avec succès",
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
    // Handle form submission here (e.g., send data to server or perform an action)
    console.log('Form data submitted:', formData);
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setIsUploading(true);
      const fileName = getRandomFileName(file.name);
      const uploadResult = await simpleUpload(
        file,
        fileName
        //setProgress
      );
      // if(uploadResult.Location){
      //     const data = formData
      //     data.photo = uploadResult.Location
      //     setFormData(data)
      // }
      setIsUploading(false);
      setFormData((prevData:any) => ({
        ...prevData,
        photo: uploadResult.Location,
      }));
  
      // Display a preview of the selected image
      const reader = new FileReader();
      reader.onload = (event) => {
        const previewUrl = event.target?.result as string;
        console.log('Preview URL:', previewUrl); // Debugging: Check the preview URL
        setPreviewImage(previewUrl); // Set the previewImage state with the URL
      };
      reader.readAsDataURL(file);
    }
  };

  const openFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  return (
    <AppLayout>
    <div className="bg-gray-100 pb-10 font-serif mb-10">
        <div className="hidden lg:flex flex-col justify-center mt-2 px-8">
          <p className="font-serif text-primary text-[12px]">En partenariat avec:</p>
          <a href="https://wlfdj.adsrv.eacdn.com/C.ashx?btag=a_976b_108c_&affid=369&siteid=976&adid=108&c=">
          <img src="/assets/parions_sport.png" alt="logo parions sport" style={{
            height: "2.625rem",
            //width: "6.625rem"
          }}/>
          </a>
        </div>
        <div className="lg:mx-[10rem]">
          <div className="flex items-center text-primary text-[27px] lg:text-[42px] pl-6 font-semibold mt-2">
            <UserCircleIcon className="w-10 h-10 text-[27px] lg:text-[42px] mr-4" />
            <h1 className="">Mon compte</h1>
          </div>
          
          <section className="flex flex-col bg-white lg:bg-slate-100 px-9 py-3 rounded-2xl mt-4">
            <div className="p-2 bg-[#F4F4F4] rounded-lg">
              <form onSubmit={handleSubmit} className="">
                <div className="lg:grid lg:grid-cols-3">
                  <div className="mb-4">
                    <label htmlFor="nom" className="flex items-center text-gray-700 font-bold mb-2">
                      <span className="mr-5">Nom:</span>
                      <BiSolidPencil className="w-5 h-5" />
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      value={user && user.lastName ? user.lastName : formData.nom}
                      onChange={handleChange}
                      className="inputClass w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                  <div className="mb-4">
                    
                    <label htmlFor="nom" className="flex items-center text-gray-700 font-bold mb-2">
                      <span className="mr-5">Nom d'utilisateur</span>
                      <BiSolidPencil className="w-5 h-5" />
                    </label>
                 
                    <input
                      type="text"
                      id="username"
                      name="username"
                      value={user && user.username ? user.username : formData.username}
                      onChange={handleChange}
                      className="inputClass w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                  <div className="mb-4">
                    
                    <label htmlFor="nom" className="flex items-center text-gray-700 font-bold mb-2">
                      <span className="mr-5">Photo de profil:</span>
                      <BiSolidPencil className="w-5 h-5" />
                    </label>
                   
                    <input
                      type="file"
                      id="photo"
                      name="photo"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                    {/* User circle icon */}
                <div className="mb-4">
                  <label
                    htmlFor="photo"
                    className="block text-gray-700 font-bold mb-2 cursor-pointer"
                    onClick={openFileInput}
                  >
                    {previewImage ? (
                      <img src={previewImage} alt="Preview" className="w-20 h-20 rounded-full mb-2" />
                    ) : (
                      
                        <span>
                          <UserCircleIcon className="w-5 h-5"/>
                        </span>
                    
                    )}
                  </label>
                </div>
                  </div>
                </div>
                
                <div className="lg:grid lg:grid-cols-3">
                  <div className="mb-4">
                    <label htmlFor="nom" className="flex items-center text-gray-700 font-bold mb-2">
                      <span className="mr-5">Prénoms:</span>
                      <BiSolidPencil className="w-5 h-5" />
                    </label>
                   
                    <input
                      type="text"
                      id="prenoms"
                      name="prenoms"
                      value={user && user.firstName ? user.firstName : formData.prenoms}
                      onChange={handleChange}
                      className="inputClass w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="nom" className="flex justify-start items-center text-gray-700 font-bold mb-2">
                      <span className="mr-5">Adresse:</span>
                      <BiSolidPencil className="w-5 h-5" />
                    </label>
                    
                    <input
                      type="text"
                      id="adresse"
                      name="adresse"
                      value={user && user.address ? user.address : formData.adresse}
                      onChange={handleChange}
                      className="inputClass w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-[#00F97C] text-primary font-bold py-2 px-10 rounded-full focus:outline-none focus:shadow-outline-blue active:bg-blue-800"
                >
                  Valider
                </button>
              </form>
            </div>
          </section>
          
        </div>       
      </div>
    </AppLayout>
  )
}

export default MyProfile
