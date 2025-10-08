import axios from "axios";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import { ApiDataItem, Team } from "@/types/types";
import { BiSolidPencil } from "react-icons/bi";
import { MdSportsRugby } from "react-icons/md";
import { BsEye } from "react-icons/bs";
import PronoCard from "./PronoCard";
import { AiOutlineClose } from "react-icons/ai";

const MyPronoList = ({
  future,
  past,
  setFuture,
  setPast,
}: {
  future: boolean;
  past: boolean;
  setFuture: (value: boolean) => void;
  setPast: (value: boolean) => void;
}) => {
  const [apiData, setApiData] = useState<ApiDataItem[]>([]); // Initialize with an empty array
  const [isLoading, setIsLoading] = useState(true);
  const [matchView, setMatchView] = useState('')
  const [isMobile, setIsMobile] = useState(false);


  const apiUrl =
    "https://brooke-prono-api-506ff5421a56.herokuapp.com/api/games";

    useEffect(() => {
      // Function to check if the window width is less than a certain threshold
      const checkIsMobile = () => {
        setIsMobile(window.innerWidth < 768); // You can adjust the threshold (768) as needed
      };
  
      // Initial check on component mount
      checkIsMobile();
  
      // Add a resize event listener to update isMobile
      window.addEventListener('resize', checkIsMobile);
  
      // Cleanup the event listener when the component unmounts
      return () => {
        window.removeEventListener('resize', checkIsMobile);
      };
    }, []);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        let params = {
          future,
          past,
          limit: 50
        };
        const response = await axios.get(apiUrl, { params });

        if (response.data.success) {
          const apiItems: ApiDataItem[] = [...response.data.data.items];
          const betData = apiItems.filter((item) => item.bet != null);
          setApiData(betData);
          setIsLoading(false); // Set isLoading to false here
          console.log(betData);
        } else {
          console.error("API Request Failed:", response.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setIsLoading(false); // Set isLoading to false in case of an error
      }
    };

    fetchData();
  }, [/*future, past*/]);

  const handleClose = () => {
      setMatchView('')
  }

  return (
    <>
      
        {isLoading ? (
          <Spinner />
        ) : (
          apiData && apiData.length > 0 ? (
            apiData.map((item, key) => {
              // Add null checks to ensure item.teams and teamChosen exist
              const dateString = item.date;
              const dateObject = new Date(dateString);
              const formattedDate = `${dateObject.toLocaleDateString(
                "fr-FR"
              )} ${dateObject.toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit"
              })}`;
              const bettedTeamId = item.bet?.teamId;
              const betDate = item.bet != null
                ? new Date(item.bet.createdAt).toLocaleDateString("fr-FR")
                : null;
              const currentDate = new Date();

                // Compare betDate to the current date
              const disabled = item.bet && new Date(item.date) < currentDate;
              console.log('date', disabled)
              
              let teamChosen: Team | null | undefined = null;
              const bonusChoiceNumber: any = item.bet?.bonusChoice;
              const bonusChoice =
                bonusChoiceNumber == 1 ? item.bonusChoiceA : item.bonusChoiceB;
              let points = 0;
              let isWinner = false;
              
              if (item.bet?.bonusValidated) {
                points += 30;
              }
              if (item.winnerId == item.bet?.teamId) {
                isWinner = true
                const team = item.teams.find((i) => i.teamId == item.winnerId);
                if (team) {
                  points += team.points;
                }
                else if(item.winnerId == null){
                  points += item.nullPoints;
                }
              }
              // else if(item.winnerId == null){
              //   points += item.nullPoints;
              // }

              if (bettedTeamId == null) {
                teamChosen = null;
              } else {
                teamChosen = item.teams.find((team) => team.teamId === bettedTeamId);
              }
              
              return (
                <>
                    {!isMobile ? (
                        <tr key={item.id} className="text-primary rounded-md text-md lg:text-lg">
                        <td className="px-4 py-2">
                          <span className="flex flex-row justify-start items-center">
                            <MdSportsRugby className="mr-3" /> 
                            <span className="text-primary font-bold text-[20px]">{item.teams[0].team.name} - {item.teams[1].team.name}</span>
                          </span>
                          
                          <span className="text-gray-400 text-[12px]">{formattedDate}</span>
                        </td>
                        <td className="px-4 py-2">
                          <span className={`${isWinner && disabled ? 'text-[#00B14A]' : 'text-[#AF1B3F]'} ${!disabled ? 'text-primary' : '' } font-bold text-[20px]`}>{teamChosen == null ? 'Match null' : teamChosen.team.name}</span> <br /> 
                          <span className="text-gray-400 text-[12px]">{betDate}</span>
                        </td>
                        <td className={`px-4 py-2 ${item.bet?.bonusValidated && disabled ? 'text-[#00B14A]' : 'text-[#AF1B3F]'} ${!disabled ? 'text-primary' : ' ' } font-bold text-[16px]`}>{item.bonusQuiz} <br /> {bonusChoice}</td>
                        <td className=" px-4 py-2 text-primary font-bold text-[20px]">{points}</td>
                        <td className="grid grid-cols-2 pt-[1.5rem] py-2">
                          <BsEye onClick={() => {
                              if(item.bet){
                                setMatchView(item.bet.matchId)
                                //console.log('papa',matchView)
                              }
                          }} className={`w-[20px] h-[20px]  ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} `} />
                          <BiSolidPencil className={`w-[20px] h-[20px] ${disabled ? 'hidden' : 'block cursor-pointer'} `} />
                        </td>
                      </tr>
                    ): (
                       <div className="">
                          <div className="flex flex-row justify-between">
                            <div className="flex flex-row justify-start items-center">
                              <MdSportsRugby className="mr-2" /> 
                              <span className="text-primary font-bold text-[16px]">{item.teams[0].team.name} - {item.teams[1].team.name}</span>
                            </div>
                            <BiSolidPencil  
                              onClick={() => {
                                if(item.bet){
                                  setMatchView(item.bet.matchId)
                                  //console.log('papa',matchView)
                                }
                            }}
                              className={`p-1 w-7 h-7 border-2 border-primary text-primary rounded-full ${disabled ? 'hidden' : 'block cursor-pointer'} `} 
                            />
                          </div>
                          
                          <div className="text-gray-400 text-[12px] mb-5">{formattedDate}</div>
                          <div className="flex flex-row justify-between">
                            <span className={`${isWinner && disabled ? 'text-[#00B14A]' : 'text-[#AF1B3F]'} ${!disabled ? 'text-primary' : '' } font-bold text-[16px] mb-2`}>{teamChosen == null ? 'Match null' : teamChosen.team.name}</span> <br /> 
                            <span className={` ${isWinner && disabled ? 'text-[#00B14A]' : 'text-[#AF1B3F]'} ${!disabled ? 'text-primary' : '' } font-bold text-[16px] mb-2`}>{isWinner ? points : 0} pts</span>
                          </div>
                          <div className="flex flex-row justify-between">
                            <span className={` ${item.bet?.bonusValidated && disabled ? 'text-[#00B14A]' : 'text-[#AF1B3F]'} ${!disabled ? 'text-primary' : '' } font-bold text-[16px]`}>{item.bonusQuiz} <br /> {bonusChoice}</span> <br /> 
                            <span className={` ${item.bet?.bonusValidated && disabled ? 'text-[#00B14A]' : 'text-[#AF1B3F]'} ${!disabled ? 'text-primary' : '' } font-bold text-[16px]`}>{item.bet?.bonusValidated ? '+30' : '0'} pts</span>
                          </div>
                          <div className="divide-x-2 border-2 my-3"></div>
                       </div>
                    )}
                    {matchView == item.bet?.matchId ? (
                        <div className=" w-full h-f-hull">
                            <div className=" bg-white fixed z-30 top-[30vh] md:left-[30vw] left-[3vw] ">
                                <AiOutlineClose onClick={handleClose} className="z-50 absolute right-[1%] top-[2%] cursor-pointer" />
                                <PronoCard 
                                item={item}
                                value={{
                                  matchId: item.bet ? item.bet.matchId : '',
                                  teamId: item.bet ? item.bet.teamId : '',
                                  bonusChoice: item.bet ? item.bet.bonusChoice.toString() : ''
                                }}
                                onChange={null}
                                disabled={disabled}
                                />
                            </div>
                        </div>
                    ): null}
                  </>
              );
            })
          ) : (
            null
          )
        )}
      
    </>
  );
};

export default MyPronoList;
