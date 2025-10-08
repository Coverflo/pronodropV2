import { RadioGroup } from "@headlessui/react";
import CountryCard from "./CountryCard";
import BonusBox from "./BonusBox";
import CtaPointChoice from "./CtaPointChoice";
import PronoType from "@/types/PronoType";
import { ApiDataItem, Team } from "@/types/types";
import { getFromLocalStorage } from "@/helpers";

interface PronoCardProps {
  item: ApiDataItem;
  value: PronoType;
  onChange: ((param: PronoType) => void) | null;
  disabled: boolean | null;
}

const PronoCard: React.FC<PronoCardProps> = ({ item, value, onChange, disabled }) => {
  const isBetDisabled = item.bet !== null && item.bet !== undefined;
  let betTeamId: string | null = null;
  let choice = 0;
  let bonusChosen: string | null = '';
  let matchNull = false;
  let choiceNull = false;
  const choices: PronoType[] | null = getFromLocalStorage('pronoData');

  //const bet = choices !== null ? choices.filter((betData)=> betData.teamId === value.teamId) : null;
  if(isBetDisabled){
      if(item.bet !== null){
          betTeamId = item.bet.teamId
          matchNull = betTeamId === null;
      }
      choice = item.bet?.bonusChoice !== undefined ? item.bet.bonusChoice : 0
  }

  console.log(item.bet)

  return (
    <>
      <div
        key={item.id}
        className={`rounded-xl px-4 py-4 bg-white mb-4 lg:px-[5rem] ${
          isBetDisabled ? "pointer-events-none opacity-60" : ""
        }`}
      >
        <h3 className="font-serif font-bold text-primary text-base text-center">
          {new Date(item.date).toLocaleDateString("fr-FR", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </h3>
        <h5 className="font-serif text-primary text-xs text-center my-3"> 
          {new Date(item.date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
          {" - TF1"}
        </h5>
        <div id={item.id}>
          <RadioGroup
            value={value.teamId}
            onChange={(param) => {
             if(typeof onChange === 'function'){
                onChange({ ...value, teamId: param });
             }
            }}
            className="teamList flex flex-row justify-between lg:px-[6rem]"
          >
            {(() => {
              const maxIterations = 2;
              const options = [];
              for (let i = 0; i < maxIterations; i++) {
                const isBetExistForThisTeam = choices && choices.some((betData) => {
                  bonusChosen = betData.bonusChoice
                  return betData.teamId === item.teams[i]?.teamId
                });
                 
                choiceNull = (choices && choices.some((betData) => betData.teamId === 'match-null')) ? true : false;
                options.push(
                  <RadioGroup.Option key={i} value={item.teams[i]?.teamId}>
                    {({ checked }) => (
                      <CountryCard
                        country={item.teams[i]?.team.name}
                        flag={item.teams[i]?.team.flag}
                        points={item.teams[i]?.points}
                        teamId={item.teams[i]?.teamId}
                        checked={isBetExistForThisTeam ? true : checked}
                        betTeamId={betTeamId}
                        matchNull={false}
                      />
                    )}
                  </RadioGroup.Option>
                );
              }

              options.splice(
                1,
                0,
                (
                  <RadioGroup.Option key="match-null" value="match-null">
                    {({ checked }) => (
                      <CountryCard
                        country="Match Nul"
                        flag="/assets/matchnul.png"
                        points={item.nullPoints}
                        teamId={`match-null`}
                        checked={choiceNull ? choiceNull : checked }
                        betTeamId={betTeamId}
                        matchNull={matchNull}
                      />
                    )}
                  </RadioGroup.Option>
                )
              );

              return options;
            })()}
          </RadioGroup>
        </div>
        <div className="border-t border-dashed border-gray-300 w-full h-2 my-3"></div>
        <BonusBox points="+30" text={item.bonusQuiz} />
        <CtaPointChoice
          leftBtnPoint={item.bonusChoiceA}
          rightBtnPoint={item.bonusChoiceB}
          value={value?.bonusChoice}
          onChange={(newBonusChoice: string) => {
            if(typeof onChange === 'function') {
              onChange({ ...value, bonusChoice: newBonusChoice })
            }
          }
          }
          choice={choice ? choice : parseInt(bonusChosen)}
        />
      </div>
    </>
  );
};

export default PronoCard;
