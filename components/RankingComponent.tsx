import useAuth from '@/state/auth';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

interface RankingProps {
  rank: string;
  playerId: string;
  playerName: string;
  points: number;
  bgColor?: string;
  bonus: number;
  isFavorite: boolean;
}

const RankingComponent: React.FC<RankingProps> = ({
  rank,
  playerId,
  playerName,
  points,
  bgColor = '#E2E8F0',
  bonus,
  isFavorite,
}) => {
  const ranking = rank.split('/')[0]; // Split the string by "/"
  const apiUrl = 'https://brooke-prono-api-506ff5421a56.herokuapp.com/api/favorites';

  const [favorite, setFavorite] = useState(isFavorite);

  const {user} = useAuth()

  const handleFavorite = async () => {
    try {
      // Check if the user is authenticated
      const response = await axios.post(apiUrl, { profileId: playerId });

      // Check if the API request was successful
      if (response.data.success) {
        // Toggle the favorite status
        setFavorite(!favorite);
      } else {
        console.error('API Request Failed:', response.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
      <div
        className={`grid grid-cols-3 gap-0 lg:grid lg:grid-cols-4 p-2 lg:p-4 rounded-md text-[14px] lg:text-lg`}
        style={{
          backgroundColor: `${user && playerId == user.id ? "#00265A" : "#E2E8F0"}`,
        }}
      >
        <span className={`${user && playerId === user.id ? "text-white" : "text-gray-600"} text-[14px] lg:text-lg font-bold`}>{ranking}</span>
        <span>
          {favorite ? (
            <AiFillStar
              onClick={handleFavorite}
              className="bg-transparent text-yellow-500 w-6 h-6 inline hover:cursor-pointer"
            />
          ) : (
            <>
              {user && user.id === playerId ? (
                <UserCircleIcon
                  className="h-5 w-5 lg:h-7 lg:w-7 text-white inline hover:cursor-pointer"
                />
              ) : (
                <AiOutlineStar
                  onClick={handleFavorite}
                  className="bg-transparent w-6 h-6 inline hover:cursor-pointer"
                />
              )}
            </>
          )}

          <span className={`${user && playerId === user.id ? "text-white" : "text-gray-800"} text-[14px] lg:text-lg  inline`}>{playerName}</span>
        </span>
        <span className={`${user && playerId === user.id ? "text-white" : "text-primary"} font-bold font-sans text-[12px] lg:text-lg`}>{points} points</span>
        <span className={`${user && playerId === user.id ? "text-white" : "text-primary"} font-bold font-sans hidden md:inline-block`}>{bonus}</span>
      </div>

  );
};

export default RankingComponent;
