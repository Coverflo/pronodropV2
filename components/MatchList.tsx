import axios from "axios";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import PronoCard from "./PronoCard";
import PronoType from "@/types/PronoType";
import { ApiDataItem, Team } from "@/types/types";

const MatchList = ({
  value,
  onChange,
  future, 
  past, 
  setFuture, 
  setPast
}: {
  value: PronoType[];
  onChange: (item: PronoType[]) => void;
  future: boolean;
  past: boolean;
  setFuture: (value: boolean) => void;
  setPast: (value: boolean) => void;
}) => {
  //   const { isAuthenticated, user, fetchUserData } = useAuth()

  const [apiData, setApiData] = useState<ApiDataItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const apiUrl = "https://brooke-prono-api-506ff5421a56.herokuapp.com/api/games";

  useEffect(() => {
    const fetchData = async () => {
      try {
        let params = {
          future, past, limit: 30
        }
        // Check if the user is authenticated
        const response = await axios.get(apiUrl, {params});

        // Check if the API request was successful
        if (response.data.success) {
          const apiItems: ApiDataItem[] = [
            ...response.data.data.items,
          ].reverse();
          setApiData(apiItems);
          console.log('API Data RR:', apiItems); // Log the data here
          onChange(
            apiItems.map((item, key) => ({
              matchId: item.id,
            //   teamId: item.teams[key].teamId,
                teamId: null,
              bonusChoice: null,
            }))
          );
          console.log("API Data:", value);
          
        } else {
          console.error("API Request Failed:", response.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        // Set isLoading to false after the request completes, regardless of success or failure
        setIsLoading(false);
      }
    };

    fetchData();
  }, [future, past]);

  const updateMatchProno = (item: PronoType): void => {
    onChange(
      value.map((element) => {
        if (element.matchId === item.matchId) {
          return item;
        }
        return element;
      })
    );
  };

  return (
    <div>
      {isLoading ? (
        // Render the spinner while authentication or data is loading
        <Spinner /> // Replace with your spinner component
      ) : (
        // Render the data when authentication and data are available
        apiData && (apiData.length > 0) ? (
          apiData.map((item, key) => (
            <PronoCard
              item={item}
              value={value[key]}
              key={key}
              onChange={updateMatchProno}
              disabled={false}
            />
          ))
        ) : (
          <div className="h-[30vh] lg:h-[70vh] lg:flex lg:flex-col justify-center items-center my-3">
              <p className="text-center mx-3">Pas de match à venir</p>
          </div>
        )
      )}
    </div>
  );

};

export default MatchList;
