"use client";
import React, { useState } from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import { GiTrophyCup } from 'react-icons/gi';
import { BsPlusCircle } from 'react-icons/bs';
import SearchBar from '@/components/SearchBar';
import RankingList from '@/components/RankingList';
import AppLayout from '@/components/Layout/Index';
import { PaginationProvider } from '@/context/PaginationContext';
import PaginationButton from '@/components/PaginationButton';

const Classement = () => {
  const [filterByFavorite, setFilterByFavorite] = useState(false);
  const [searchText, setSearchText] = useState('');

  const handleFilter = (value: boolean) => {
    setFilterByFavorite(value);
  };

  const handleSearch = (text: string) => {
    setSearchText(text);
  };


  return (
    <PaginationProvider>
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
          <div className="flex items-center text-primary text-2xl pl-6 font-semibold mt-2 lg:hidden">
            <GiTrophyCup className="w-6 h-6 mr-4" />
            <h1 className="">Classement</h1>
          </div>
          <div className="hidden lg:grid grid-cols-3">
              <div className="flex items-center text-primary text-2xl font-semibold mt-2">
                <GiTrophyCup className="w-6 h-6 mr-4" />
                <h1 className="">Classement</h1>
              </div>
              <div className="flex flex-row font-extrabold text-lg lg:text-sm mt-3">
                <button
                  className={`text-white px-4 py-2 mr-3 rounded-full text-center ${
                    !filterByFavorite ? 'bg-primary' : 'bg-gray-300'
                  }`}
                  onClick={() => handleFilter(false)}
                >
                  Tous
                </button>
                <button
                  className={`flex flex-row justify-center items-center border-2 border-primary text-primary px-4 py-2 rounded-full text-center ${
                    filterByFavorite ? 'bg-primary text-white' : 'bg-gray-300 text-primary'
                  }`}
                  onClick={() => handleFilter(true)}
                >
                  {filterByFavorite ? (
                    <AiFillStar className="bg-transparent text-yellow-500 w-7 h-7" />
                  ) : (
                    <AiOutlineStar className="bg-transparent w-7 h-7" />
                  )}
                  Mes Favoris
                </button>
              </div>
              <div className="pt-3">
              <SearchBar onSearch={handleSearch} />
              </div>
                
          </div>
          <section className="flex flex-col bg-white lg:bg-slate-100 px-9 py-3 rounded-2xl mt-4">
            <div className="lg:hidden">
              <div className="flex justify-start font-extrabold text-lg w-full mt-3">
                <button
                  className={`text-white px-4 py-2 mr-3 rounded-full text-center ${
                    !filterByFavorite ? 'bg-primary' : 'bg-gray-300'
                  }`}
                  onClick={() => handleFilter(false)}
                >
                  Tous
                </button>
                <button
                  className={`flex flex-row justify-center items-center border-2 border-primary text-primary px-4 py-2 rounded-full text-center ${
                    filterByFavorite ? 'bg-primary text-white' : 'bg-gray-300 text-primary'
                  }`}
                  onClick={() => handleFilter(true)}
                >
                  {filterByFavorite ? (
                    <AiFillStar className="bg-transparent text-yellow-500 w-7 h-7" />
                  ) : (
                    <AiOutlineStar className="bg-transparent w-7 h-7" />
                  )}
                  Mes Favoris
                </button>
              </div>
              <div className="my-5">
              <SearchBar onSearch={handleSearch} />
              </div>
            </div>
            <RankingList filterByFavorite={filterByFavorite} searchText={searchText}/>
            <PaginationButton />
          </section>
          <section
            className="md:hidden"
            style={{
              width: "100vw",
            }}
          >
            <a href="https://wlfdj.adsrv.eacdn.com/C.ashx?btag=a_976b_108c_&affid=369&siteid=976&adid=108&c=">
            <img
              src="/assets/affiliate-mob-new.jpeg"
              alt=""
              style={{
                width: "100vw",
                height: "5.313rem",
              }}
            />
            </a>
          </section> 
        </div>       
      </div>
    </AppLayout>
    </PaginationProvider>
  );
};

export default Classement;
