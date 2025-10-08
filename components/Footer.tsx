import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <>
    <div className="hidden warning-banner px-3 bg-black text-white  lg:flex py-3 mb-0.5">
        <img src="/assets/18ans.png" alt="-18 ans image avertissement" style={{
            width: "40px",
            height: "40px",
            marginRight: "25%"
        }} />
        <p className="text-sm w-[50%] text-center">Les jeux d’argent et de hasard peuvent être dangereux : pertes d’argent, conflits familiaux, addiction... retrouvez nos conseils sur joueurs-info-service.fr (09 74 75 13 13 - appel non surtaxé)</p>
    </div>
    <div className="px-8 py-5 bg-black font-sans font-semibold text-white lg:px-[10rem]">
        <div className="md:flex flex-row justify-between md:mb-[100px]">
            <div className="mb-5">
                <img src="/assets/logo-pronodrop.png" alt="prono drop logo" style={{
                    width: "7.563rem",
                    height: "3.563rem"
                }}/>
            </div>
            <div className="md:hidden text-xs py-3">
                <ul className="flex flex-row justify-between mb-5">
                    <li className="">
                        <ul>
                            <li className="py-1"><Link href="/comment-jouer">Comment jouer ?</Link> </li>
                            <li className="py-1"><Link href="/recompenses">Récompenses</Link> </li>
                            <li className="py-1"><Link href="/classement">Classement</Link> </li>
                            <li className="py-1"><Link href="/conditions-generales-utilisation"> Conditions Générales d'Utilisation</Link></li>
                        </ul>
                    </li>
                    <li className="relative -left-6">
                        <ul>
                            <li className="py-1"><Link href="/connexion">Se connecter</Link> </li>
                            <li className="py-1"><Link href="/connexion">S'inscrire</Link> </li>
                        </ul>
                    </li>
                </ul>
            </div>
            <ul className="hidden md:inline-block">
                <li className="py-1"><Link href="/comment-jouer">Comment jouer ?</Link> </li>
                <li className="py-1"><Link href="/recompenses">Récompenses</Link> </li>
                <li className="py-1"><Link href="/classement"> Classement</Link></li>
                <li className="py-1"><Link href="/conditions-generales-utilisation"> Conditions Générales d'Utilisation</Link></li>
            </ul>
            <ul className="hidden md:inline-block">
                <li className="py-1"><Link href="/connexion">Se connecter</Link> </li>
                <li className="py-1"><Link href="/">S'inscrire</Link> </li>
            </ul>
            {/* <div className="text-xs md:text-[16px] py-3">
                
                
            </div> */}
            <div className="flex flex-row justify-start mb-7">
                <Link href="#" className="pr-3">
                    <img src="/assets/prono-fb.png" alt="brooke prono facebook link" className="h-7"/>
                </Link>
                <Link href="#" className="pr-3">
                    <img src="/assets/prono-insta.png" alt="brooke prono instagram link" className="h-7"/>
                </Link>
                <Link href="#" className="pr-3">
                    <img src="/assets/prono-tiktok.png" alt="brooke tiktok facebook link" className="h-7"/>
                </Link>
                <Link href="#" className="pr-3">
                    <img src="/assets/prono-x.png" alt="brooke prono x link" className="h-7"/>
                </Link>
            </div>
        </div>
        <div className="border-t border-white w-full h-2 my-2"></div>
        <div className="md:flex flex-row justify-between">
            <p className="font-sans font-semibold text-10 md:text-[14px] mb-2">Pronodrop a été créé en partenariat avec Parions Sport en ligne.</p>
            <p className="font-sans font-semibold text-10 md:text-[14px]">© 2023 - Un jeu développé par Expected</p>
        </div>
    </div>
    </>
  )
}

export default Footer
