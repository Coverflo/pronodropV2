"use client";
import { createUser, loginUser } from "@/api/users";
import AppLayout from "@/components/Layout/Index";
import PasswordResetModal from "@/components/PasswordReset";
import { validateLoginData, validateUserCreation } from "@/helpers/validators";
import useAuth, { setAuthHeaders } from "@/state/auth";
import { UserRole } from "@/types/IUser";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState, useCallback } from "react";

const AuthPage = () => {
  const [submitData, setSubmitData] = useState({
    email: "",
    password: "",
    username: "",
    confirmPassword: "",
    birthDate: "",
  });
  const SCREEN = {
    LOGIN: "login",
    SIGNUP: "signup",
  };

  const [screen, setScreen] = useState(SCREEN.LOGIN);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState("");
  

  const isSignupScreen = screen === SCREEN.SIGNUP;

  const { fetchUserData } = useAuth();
  const { push } = useRouter();

  const onKeyChange = (key: string, value: string) => {
    setSubmitData((prevState) => {
      return {
        ...prevState,
        [key]: value,
      };
    });
  };

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      try {
        const { error: err, valid } = isSignupScreen
        ? validateUserCreation(submitData)
        : validateLoginData(submitData);

      //console.log({ err, valid });
      if (err) {
        setValidationError(err);
        return;
      } 
        e.preventDefault();
        setIsSubmitting(true);
        const request = isSignupScreen ? createUser : loginUser;
        const { data } = await request(submitData);
        if (data.success) {
          setAuthHeaders(data.data);
          const u = await fetchUserData();
          if (u) {
            push(
              [UserRole.ADMIN, UserRole.SUPER_ADMIN].includes(u.userRole)
                ? `/dashboard`
                : "/profile"
            );
          }
        }
      } catch (error: any) {
        if (error?.response?.data?.message) {
          setValidationError(error.response.data.message);
        } else {
          setValidationError("Une erreur est survenue");
        }
        setIsSubmitting(false);
      } finally {
        //setIsSubmitting(false);
      }
    },
    [submitData, isSignupScreen]
  );

  const { valid, error } = isSignupScreen
    ? validateUserCreation(submitData)
    : validateLoginData(submitData);

  console.log({ error });

  const isSubmitDisabled = !valid || isSubmitting;

  return (
    <AppLayout>
      <div className="bg-gray-100 p-4 text-primary">
        <div className="max-w-3xl mx-auto my-5 py-6 px-4 md:px-10 md:pt-10 md:pb-20 bg-white rounded-xl">
          <div className="max-w-[500px] mx-auto">
            <div className="flex justify-around items-center">
              <h5
                className={`font-serif font-semibold text-xl cursor-pointer ${
                  !isSignupScreen ? "text-primary" : "text-gray-400"
                }`}
                onClick={() => {
                  setScreen(SCREEN.LOGIN);
                }}
              >
                Se connecter
              </h5>
              <div className="h-8 w-[1px] bg-primary" />
              <h5
                className={`font-serif font-semibold text-xl cursor-pointer ${
                  isSignupScreen ? "text-primary" : "text-gray-400"
                }`}
                onClick={() => {
                  setScreen(SCREEN.SIGNUP);
                }}
              >
                S'inscrire
              </h5>
            </div>
          </div>
          <div className="mt-6 max-w-[480px] mx-auto">
            <h6 className="md:max-w-[90%] md:mx-auto font-serif font-semibold text-lg text-center mt-3 mb-5">
              L’inscription à Prono Drop est réservée aux{" "}
              <span className="text-yellow-500"> personnes majeures</span>.
            </h6>
            {validationError || error && (
              <div className="bg-red-100 text-red-700 text-sm font-serif px-5 py-2 rounded-lg my-4">
                <p>{validationError  || error}</p>
              </div>
            )}
            <form onSubmit={onSubmit}>
              <div>
                <input
                  type="email"
                  id="email"
                  placeholder="ADRESSE EMAIL"
                  className="bg-gray-50 border border-primary focus:border-primary text-gray-900 rounded-full block w-full px-5 py-4 text-sm font-serif"
                  value={submitData.email}
                  onChange={(e) => onKeyChange("email", e.target.value)}
                  required
                />
              </div>

              {isSignupScreen && (
                <div className="mt-6">
                  <input
                    type="text"
                    id="username"
                    placeholder="NOM D'UTILISATEUR"
                    className="bg-gray-50 border border-primary focus:border-primary text-gray-900 rounded-full block w-full px-5 py-4 text-sm font-serif"
                    value={submitData.username}
                    onChange={(e) => onKeyChange("username", e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="mt-6">
                <input
                  type="password"
                  id="password"
                  placeholder="MOT DE PASSE"
                  className="bg-gray-50 border border-primary focus:border-primary text-gray-900 rounded-full block w-full px-5 py-4 text-sm font-serif"
                  value={submitData.password}
                  onChange={(e) => onKeyChange("password", e.target.value)}
                  required
                />
              </div>

              {isSignupScreen && (
                <div className="mt-6">
                  <input
                    type="password"
                    id="confirmPassword"
                    placeholder="CONFIRMEZ LE MOT DE PASSE"
                    className="bg-gray-50 border border-primary focus:border-primary text-gray-900 rounded-full block w-full px-5 py-4 text-sm font-serif"
                    value={submitData.confirmPassword}
                    onChange={(e) =>
                      onKeyChange("confirmPassword", e.target.value)
                    }
                    required
                  />
                </div>
              )}

              {!isSignupScreen ? (
                <div className="flex justify-between items-center mt-5">
                  <div className="flex items-center">
                    <input
                      id="remember_me"
                      type="checkbox"
                      className="bg-primary"
                    />
                    <label
                      htmlFor="remember_me"
                      className="font-serif text-primary text-sm ml-1"
                    >
                      Se souvenir de moi
                    </label>
                  </div>

                  <p
                    onClick={() => {
                      window.location.href = "/forgotten-password"
                    }}
                    className="cursor-pointer text-sm text-primary font-serif underline"
                  >
                    Mot de passe oublié?
                  </p>
                  
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-end mt-6">
                    <label
                      htmlFor="birthDate"
                      className="text-primary font-serif text-[14px] mr-3"
                    >
                      DATE DE NAISSANCE
                    </label>
                    <>
                      <input
                        type="date"
                        id="birthDate"
                        placeholder="JJ/MM/AAAA"
                        className="bg-gray-50 border border-primary focus:border-primary text-gray-900 rounded-full block px-5 py-4 text-sm font-serif"
                        value={submitData.birthDate}
                        onChange={(e) =>
                          onKeyChange("birthDate", e.target.value)
                        }
                        required
                      />
                    </>
                  </div>

                  <div className="mt-10">
                    <div className="flex items-center">
                      <input
                        id="acceptedRules"
                        type="checkbox"
                        className="bg-primary"
                      />
                      <label
                        htmlFor="acceptedRules"
                        className="font-serif text-primary text-sm ml-1"
                      >
                        J’accepte les règles de Brooke Prono.
                      </label>
                    </div>

                    <div className="flex items-center mt-2">
                      <input
                        id="newsletter"
                        type="checkbox"
                        className="bg-primary"
                      />
                      <label
                        htmlFor="newsletter"
                        className="font-serif text-primary text-sm ml-1"
                      >
                        Je souhaite être informé par mail des nouveautés de la
                        plateforme.
                      </label>
                    </div>
                  </div>
                </div>
              )}
              <button
                className={`w-full flex items-center justify-center mt-10 font-serif text-sm rounded-3xl ${
                  valid
                    ? isSignupScreen
                      ? "text-yellow-500"
                      : "text-white"
                    : "text-primary"
                } px-12 py-4 ${
                  !isSubmitDisabled
                    ? "bg-primary cursor-pointer"
                    : "bg-disabled cursor-not-allowed"
                }`}
                onClick={onSubmit}
                disabled={isSubmitDisabled}
              >
                {isSignupScreen ? "VALIDER" : "SE CONNECTER"}
                {isSubmitting && (
                  <svg
                    aria-hidden="true"
                    className="w-8 h-8 ml-4 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                    viewBox="0 0 100 101"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                      fill="currentColor"
                    />
                    <path
                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                      fill="currentFill"
                    />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default AuthPage;
