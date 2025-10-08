import Image from "next/image";
import React, { useEffect, useState } from "react";
import LeftLabelToggle from "./LeftLabelToggle";
import PronoBtn from "./PronoBtn";
import MatchList from "./MatchList";
import PronoType from "@/types/PronoType";
import axios from "axios";
import useAuth from "@/state/auth";
import { useRouter } from "next/navigation";
import { BsFillCheckCircleFill } from "react-icons/bs";
import { deleteFromLocalStorage, getFromLocalStorage, saveToLocalStorage } from "@/helpers";
import sendBetValidationEmail from "@/api/sendBetValidationEmail";

const ContentSection = () => {
  const handleImageClick = () => {
    // Redirect to the desired link when the image is clicked
    window.location.href =
      "https://wlfdj.adsrv.eacdn.com/C.ashx?btag=a_976b_108c_&affid=369&siteid=976&adid=108&c=";
  };

  const [pronos, setPronos] = useState<PronoType[]>([]);
  const [validated, setValidated] = useState<boolean>(false);
  const [_, setIsLoading] = useState<boolean>(false);
  const [future, setFuture] = useState(true)
  const [past, setPast] = useState(false)
  const { user,isAuthenticated } = useAuth();
  const router = useRouter();
  const [isSticky, setIsSticky] = useState(false);

  const submitPronostics = async () => {
    const filteredPronos = pronos.filter(
      (p) => p.bonusChoice !== null && p.teamId !== null,
    );
    if (isAuthenticated) {
      const pronoData = getFromLocalStorage('pronoData')
      let userPronoData = pronoData !== null ? pronoData : filteredPronos
      setIsLoading(true);
      for (let item of userPronoData) {
        try {
          await axios.post(
            "https://brooke-prono-api-506ff5421a56.herokuapp.com/api/bets", 
            item,
          );
        } catch (err) {
          setValidated(false);
          setIsLoading(false);
          return;
        }
      }
      setIsLoading(false);
      setValidated(true);
      if(isAuthenticated && user){
         sendBetValidationEmail(user.email, user.username)
      }
      deleteFromLocalStorage('pronoData')
      router.push("/profile");
    } else {
      //Save data temporary in localStorage
      if( filteredPronos && null === getFromLocalStorage('pronoData')){
          saveToLocalStorage('pronoData', filteredPronos)
      }
      router.replace("/connexion");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Define the position (in pixels) where you want the link to become sticky
      const stickyPosition = 400; // Adjust this value as needed
      
      if (window.scrollY >= stickyPosition) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="lg:flex flex-row justify-start lg:bg-[#FAF9F7] lg:px-[5.5%] lg:mt-3 lg:relative">
      <section className="md:hidden px-6 relative -top-[5vh]">
          <div>
            <a href="https://wlfdj.adsrv.eacdn.com/C.ashx?btag=a_976b_108c_&affid=369&siteid=976&adid=108&c=">
              <img
                className="border-4 border-white"
                src="/assets/affiliate-mob-new.jpeg"
                alt="parions sport top affiliate banner"
                style={{
                  width: "100%",
                }}
              />
            </a>
          </div>
      </section>
      <div
        style={{
          width: "18vw",
          bottom: "0%",
          left: 0
        }}
      >
        <img
          onClick={handleImageClick}
          src="/assets/affiliate-lg.jpeg"
          alt="brooke prono lien affiliation parions sport"
          className={`hidden lg:inline-block cursor-pointer h-auto ${isSticky ? 'fixed top-[10%] left-[0] w-[18vw] z-30' : 'lg:hidden'}`}
        />
      </div>
      <div className="bg-gray-100 w-full">
        <div className="flex flex-row justify-between h-8 py-6 p-4 md:px-10">
          {/* Logo and switch */}
          <div className="flex flex-row items-center justify-center pb-3 pt-3">
            <Image
              src="/assets/logor23.png"
              alt="Logo Rugby Paris 2023"
              width={30}
              height={50}
              className="mr-3"
            />
            <p>
              <span className="lg:text-md text-sm text-[#0A2AA9] font-serif font-medium">
                RUGBY
              </span>
              <br />
              <span className="lg:text-md text-sm text-primary font-serif font-bold">
                PARIS 2023
              </span>
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <div className="hidden lg:inline-block">
              <LeftLabelToggle label="Match à venir"
              isChecked={future}
              setIsChecked={setFuture}
              />
            </div>
            <div>
              <LeftLabelToggle label="Match Passés"
              isChecked={past}
              setIsChecked={setPast}
              />
            </div>
          </div>
        </div>
        {/* Content section*/}
        <section className="p-4 md:px-10">
          <MatchList value={pronos} onChange={setPronos} past={past} future={future} setFuture={setFuture} setPast={setPast} />
          <div className="space-y-4"></div>

          <div className="flex items-center justify-center lg:absolute">
            {!validated ? (
              <PronoBtn onClick={submitPronostics} size={18} />
            ) : (
              <button
                className="flex flex-row justify-center items-center text-white px-4 py-2 rounded-md text-center bg-gradient-to-r from-cyan-300 to-green-500 fixed bottom-[4vh] right-[2rem] z-30 lg:right-[8rem] lg:bottom-0[4vh]"
                style={{
                  width: "17rem",
                  height: "4.313rem",
                }}
              >
                <BsFillCheckCircleFill className="w-6 h-6 mr-2" />
                Prono validés
              </button>
            )}
          </div>
        </section>
        <section
          className="lg:hidden"
          style={{
            width: "100vw",
          }}
        >
          <a href="https://wlfdj.adsrv.eacdn.com/C.ashx?btag=a_976b_108c_&affid=369&siteid=976&adid=108&c=">
            <img
              src="/assets/affiliate-mob-new.jpeg"
              alt=""
              style={{
                width: "100%",
              }}
            />
          </a>
        </section>
      </div>
      <div
        style={{
          width: "18vw",
          top: "10%",
          right: 0
        }}
      >
        <img
          onClick={() => handleImageClick()}
          src="/assets/affiliate-lg.jpeg"
          alt="brooke prono lien affiliation parions sport"
          className={`hidden lg:inline-block cursor-pointer h-auto ${isSticky ? 'fixed top-[10%] right-[0] w-[18vw] z-30' : 'lg:hidden'}`}
        />
      </div>
    </div>
  );
};

export default ContentSection;
