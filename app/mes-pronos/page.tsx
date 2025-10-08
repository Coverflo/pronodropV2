"use client";
import Container from '@/components/Layout/Container';
import AppLayout from '@/components/Layout/Index'
import useAuth from '@/state/auth';
import React, {  useState } from 'react'
import { BiSolidPencil } from "react-icons/bi";
import { MdSportsRugby } from "react-icons/md";
import { FaDice } from "react-icons/fa";
import axios from 'axios';
import { toast } from 'react-toastify';
import MatchList from '@/components/MatchList';
import MyPronoList from '@/components/MyPronoList';
import { IGamePopulated } from '@/types/IGame';
import LeftLabelToggle from '@/components/LeftLabelToggle';

const MesPronos = () => {
  
  const {user, isAuthenticated} = useAuth()
//   const [games, setGames] = useState<IGamePopulated[]>([]);
  const [future, setFuture] = useState(true)
  const [past, setPast] = useState(true)
  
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
          <div className="hidden lg:flex flex-row text-primary text-[27px] lg:text-[42px] pl-6 font-semibold mt-2">
            <FaDice className="w-10 h-10 text-[27px] lg:text-[42px] mr-4" />
            <h1 className="">Mes Pronostics</h1>
            <div className="lg:absolute lg:right-[15%] invisible">
              <LeftLabelToggle label="Match à venir"
              isChecked={future}
              setIsChecked={setFuture}
              />
            </div>
            {/* <div className="hidden lg:inline">
              <LeftLabelToggle label="Match à venir"
              isChecked={future}
              setIsChecked={setFuture}
              />
            </div> */}
          </div>
          <div className="lg:hidden grid grid-cols-2 text-primary text-[16px] pl-6 font-semibold mt-2">
           <div className="flex flex-row justify-start items-start">
            <FaDice className="w-6 h-6 text-[16px] mr-2" />
            <h1 className="">Mes Pronostics</h1>
           </div>
            <div className="invisible">
              <LeftLabelToggle label="Match à venir"
              isChecked={future}
              setIsChecked={setFuture}
              />
            </div>
            {/* <div className="hidden lg:inline">
              <LeftLabelToggle label="Match à venir"
              isChecked={future}
              setIsChecked={setFuture}
              />
            </div> */}
          </div>

          <section className="flex flex-col bg-white lg:bg-slate-100 px-9 py-3 rounded-2xl mt-4">
            <div className="p-2 bg-[#F4F4F4] rounded-lg">
            <div>
          <div className="mb-5 w-full overflow-x-auto">
            <table className="hidden lg:table lg:table-auto lg:min-w-full lg:border-collapse">
                <thead>
                <tr className='border-b-2 border-gray-300'>
                    <th className="py-2">Match</th>
                    <th className="py-2">Votre Prono</th>
                    <th className="py-2">Bonus</th>
                    <th className="py-2">Points</th>
                    <th className="py-2 invisible">............</th>
                </tr>
                </thead>
                <tbody>
                    <MyPronoList
                        // value={games} 
                        past={past} 
                        future={future} 
                        setFuture={setFuture} 
                        setPast={setPast} 
                    />
                </tbody>
            </table>
            <div className="mobile-prono-list-view lg:hidden ">
                  <MyPronoList
                        // value={games} 
                        past={past} 
                        future={future} 
                        setFuture={setFuture} 
                        setPast={setPast} 
                    />
            </div>
          </div>
        </div>
            </div>
          </section>
          
        </div>       
      </div>
    </AppLayout>
  )
}

export default MesPronos
