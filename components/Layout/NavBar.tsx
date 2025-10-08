"use client";
import { ReactElement } from "react";
import Link from "next/link";
import { Disclosure } from "@headlessui/react";
import {
  Bars3BottomRightIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import useAuth from "@/state/auth";
import UserProfileLoggedIn from "../UserProfileLoggedIn";
import UserProfileDisplay from "../UserProfileDisplay";
import UserProfile from "../UserProfileLoggedIn";

const links: {
  icon?: ReactElement;
  label: string;
  active: boolean;
  link: string;
}[] = [
  // {
  //   label: "Jouer",
  //   active: false,
  // },
  {
    label: "Comment Jouer?",
    active: false,
    link: "/comment-jouer",
  },
  {
    label: "Récompenses",
    active: false,
    link: "/recompenses",
  },
  {
    label: "Classement",
    active: false,
    link: "/classement",
  },
  // {
  //   label: "Mon compte",
  //   active: false,
  // },
];

const NavBar = () => {
  const { user } = useAuth();
  return (
    <Disclosure as="header" className="bg-transparent">
      {({ open }) => (
        <>
          <header className="bg-primary">
            <div className="p-3 md:py-5 md:pl-14 md:pr-20">
              <nav className="flex items-center justify-between">
                <div className="flex space-x-8">
                  <Link href="/">
                    <img
                      src="/assets/logo-pronodrop.png"
                      alt="brooke logo"
                      style={{
                        width: "5.063rem",
                        height: "2.375rem",
                      }}
                    />
                  </Link>
                  <p className="text-white text-sm hidden lg:block">
                  Le jeu de Pronos rugby 100% gratuit en partenariat {" "}
                   <br /> avec parions sport en ligne.
                  </p>
                </div>
                <div>
                  <ul className="flex space-x-4 items-center">
                    <li className="mr-8 hidden md:inline-block">
                      <ul className="flex items-center justify-between space-x-12">
                        {links.map((item, index) => (
                          <li key={`desktop-item-${index}`}>
                            <Link
                              className="text-white text-sm font-bold uppercase truncate"
                              href={item.link}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                    <li>
                      {user ? (
                         <UserProfile />
                      ) : (
                        <Link
                          className="font-serif text-[#00F97C] px-6 py-2 border border-[#00F97C] rounded-full"
                          href="/connexion"
                        >
                          Connexion
                        </Link>
                      )}
                    </li>
                    <li className="flex items-center justify-center md:hidden">
                      <Disclosure.Button className="my-auto">
                        <Bars3BottomRightIcon className="h-9 w-9 text-white" />
                      </Disclosure.Button>
                    </li>
                  </ul>
                </div>
              </nav>

              <Disclosure.Panel className="bg-gradient-to-br from-[#e39c3d] to-[#eacf72] rounded-br-[55px] px-14 relative">
                <h1 className="text-white font-bold pt-4 font-serif">Menu</h1>
                <ul className="text-white pt-6 grid divide-y pb-8">
                  {links.map((item, index) => (
                    <li className="py-2 cursor-pointer" 
                        key={`mobile-item-${index}`}
                    >

                      <Link
                        className="font-medium truncate font-serif py-2 block pr-[100px] "
                        href={item.link}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                {/* <img
                  src="/assets/Groupe 129.png"
                  alt=""
                  className="absolute bottom-0 right-0 w-64"
                /> */}
              </Disclosure.Panel>
            </div>
          </header>
        </>
      )}
    </Disclosure>
  );
};

export default NavBar;
