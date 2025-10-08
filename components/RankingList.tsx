"use client";
import React, { useEffect, useState } from 'react';
import RankingComponent from './RankingComponent';
import { ClassementDataItem } from '@/types/types';
import axios from 'axios';
import useAuth from '@/state/auth';
import Spinner from './Spinner';
import { usePagination } from '@/context/PaginationContext';

interface RankingListProps {
  filterByFavorite: boolean;
  searchText: string; // Add this prop
}

const RankingList: React.FC<RankingListProps> = ({ filterByFavorite, searchText }) => {
  const apiUrl = 'https://brooke-prono-api-506ff5421a56.herokuapp.com/api/users/classement';

  const [apiData, setApiData] = useState<ClassementDataItem[] | any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userClassement, setUserClassement] = useState<ClassementDataItem | null>(null);
  const { user, isAuthenticated } = useAuth();
  const { currentPage } = usePagination();
  const totalPages = apiData?.data?.totalPages || 1;
  
  const fetchUserInClassement = async() => {
    
    if(isAuthenticated && user){
      
      const userResponse = await axios.get(`${apiUrl}?limit=500`);
      if (userResponse.data.success) {
        const allClassement: ClassementDataItem[] = [...userResponse.data.data.items];
        const tempData = allClassement.filter((item) => item.userId == user?.id)
        
        if(tempData.length > 0){
          console.log('new api data',tempData)
          return tempData
        }
      }
    }
  }
  useEffect(() => {
    const fetchData = async (page: number = 1) => {
        try {
          const response = await axios.get(`${apiUrl}?limit=10&page=${page}`);
  
          if (response.data.success) {
            const apiItems: ClassementDataItem[] = [...response.data.data.items];
  
            setApiData((prevApiData: any) => [...prevApiData, ...apiItems]);
            // console.log('API Data RR:', filteredItems);
          } else {
            console.error('API Request Failed:', response.data);
          }
        } catch (error) {
          console.error('Error fetching data:', error);
        } finally {
          setIsLoading(false);
        }
    };
    fetchData(currentPage); 
  }, [currentPage]); // Include searchText in dependencies
  
  const Uclassement = fetchUserInClassement();

  // Filter apiData based on filterByFavorite prop
  const filteredApiData = filterByFavorite
    ? apiData.filter((data: ClassementDataItem) => data.isFavorite)
    : apiData;
    if (user) {
      // Find the index of the user in the array
      const userIndex = filteredApiData.findIndex((item:ClassementDataItem) => item && item.user.id === user.id);
    
      if (userIndex !== -1) {
        // If the user is found, remove it from the array and...
        const userItem = filteredApiData.splice(userIndex, 1)[0];
        // ...unshift it to the beginning of the array
        filteredApiData.unshift(userItem);
      }
    }
    // Add Uclassement to the beginning of the array
    Uclassement.then((result) => {
      console.log(result);
      if(result){
        const userIdExists = filteredApiData.some((item:ClassementDataItem) => item.user && item.user.id === result[0].userId);

        if (!userIdExists) {
          // If userId doesn't exist, add result[0] to the beginning of the array
          filteredApiData.unshift(result[0]);
        }
        console.log(filteredApiData)
      }
    }).catch((error) => {
      console.error('An error occurred:', error);
    });
   
    // Filter data based on filterByFavorite and searchText
    const filteredItems = filteredApiData.filter((data: ClassementDataItem) => {
      const isFavoriteMatch = !filterByFavorite || data.isFavorite;
      const isSearchMatch = data && data.user.username.toLowerCase().includes(searchText.toLowerCase());

      return isFavoriteMatch && isSearchMatch;
    });
    console.log('class', filteredItems)
  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : (
        <div>
          <div className="mb-5">
            <div className="hidden md:grid grid-cols-4 gap-4 text-gray-600 font-semibold">
              <div className="p-2">Classement</div>
              <div className="p-2">Joueur</div>
              <div className="p-2">Points</div>
              <div className="p-2">Bonus validés</div>
            </div>

            <div className="space-y-5">
              {filteredItems.length > 0 &&
                filteredItems.map((data: ClassementDataItem, index: number) => (
                  <RankingComponent
                    key={index}
                    rank={data.ranking}
                    playerId={data.user.id}
                    playerName={data.user.username}
                    points={data.points}
                    bgColor="#E2E8F0"
                    bonus={data.validatedBonus}
                    isFavorite={data.isFavorite}
                  />
                ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RankingList;
