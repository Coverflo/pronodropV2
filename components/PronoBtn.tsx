"use client";
import React,{useState, useEffect} from "react";

interface PronoBtnProps {
  size: number;
  onClick: () => Promise<void>;
}

const PronoBtn: React.FC<PronoBtnProps> = ({ size, onClick }) => {
  if (size == 0) {
    size = 22.125;
  }
  const buttonStyle = {
    background: "#22F97C",
    width: `${size}rem`,
    height: `${size / 4.5}rem`, // Adjust height based on the size prop (assuming height is 1/4 of the width)
  };

  const [isScrolled, setIsScrolled] = useState(false);

  // Function to check if the user has scrolled to a certain part of the site
  const handleScroll = () => {
    const scrollY = window.scrollY;

    // Define a scroll threshold based on device type (mobile or desktop)
    const isMobile = window.matchMedia('(max-width: 768px)').matches; // Adjust the breakpoint as needed
    const scrollThreshold = isMobile ? 80 : 100;

    if (scrollY > scrollThreshold) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };
  // useEffect(() => {
  //   window.addEventListener('scroll', handleScroll);

  //   // Clean up the event listener when the component unmounts
  //   return () => {
  //     window.removeEventListener('scroll', handleScroll);
  //   };
  // }, []);

  return (
    // <div className={`flex justify-center items-center ${isScrolled ? 'fixed bottom-[4vh] right-[2rem] z-30' : 'fixed'} lg:right-[8rem] lg:top-[20rem]`}>
    <div className={`flex justify-center items-center fixed bottom-[4vh] z-30 lg:right-[8rem] lg:bottom-0[4vh]`}>
      <div>
         <button
          className="text-[#0A2AA9] py-4 px-7 rounded-lg font-serif"
          onClick={() => onClick()}
          style={buttonStyle}
        >
          Je valide mes pronos
        </button>
      </div>
       
    </div>
  );
};

export default PronoBtn;
