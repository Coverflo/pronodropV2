"use client";
import { getBets } from "@/api/admin";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import LoadingData from "@/components/Utils/LoadingData";
import { formateDate } from "@/helpers";
import { STATUS } from "@/helpers/data";
//import useDisclosure from "@/hooks/useDisclosure";
import { IBetPopulated } from "@/types/IGame";
import React, { useState, useEffect } from "react";
/* import { AiFillDelete } from "react-icons/ai";
import { FiEdit2 } from "react-icons/fi"; */
import ReactPaginate from "react-paginate";

export default function DashboardTeams() {
  const [teams, setBets] = useState<{
    items: IBetPopulated[];
    totalPages: number;
    total: number;
  }>({
    items: [],
    totalPages: 0,
    total: 0,
  });
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");

  //const [selectedItem, setSelectedItem] = useState<IBetPopulated | null>(null);

  useEffect(() => {
    const fetchBets = async () => {
      try {
        const params = {
          page,
          limit: 25,
        } as any;
        setStatus(STATUS.LOADING);
        const { data } = await getBets(params);
        console.log(data.data);
        if (data.success) {
          setBets(data.data);
          setStatus(STATUS.LOADED);
        }
      } catch (error) {
        console.error(error);
        setStatus("FAILED");
      }
    };
    fetchBets();
  }, [page]);

  /*   const onSaved = useCallback(
    (item: IBetPopulated) => {
      const itemExist = teams.items.find((r) => r.id === item.id);
      //if item id is present, update the item  else create a new item
      if (itemExist) {
        setBets((r) => ({
          ...r,
          items: r.items.map((r) => (r.id === item.id ? item : r)),
        }));
        setSelectedItem(null);
      } else {
        setBets((r) => ({
          ...r,
          items: [item, ...r.items],
        }));
      }
    },
    [teams]
  );
  const onDeleted = useCallback(() => {
    if (selectedItem) {
      setBets((d) => ({
        ...d,
        items: d.items.filter((r) => r.id !== selectedItem.id),
      }));
    }
  }, [selectedItem]); */

  return (
    <DashboardLayout>
      <div>
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-serif font-semibold mb-8">
            Liste des pronostiques
          </h1>
        </div>
        <div>
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400 font-serif">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Date
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Utilisateur
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Match
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Paris
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Bonus
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {teams.items.map((item) => (
                  <tr
                    key={item.id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      {formateDate(item.createdAt, "DD/MM/YYYY hh:mm")}
                    </th>
                    <td className="px-6 py-4">{item.user?.username}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div>
                          <img
                            src={item.match?.teams?.[0].team?.flag}
                            alt=""
                            className="object-cover w-[60px] h-auto rounded-md"
                          />
                          <div className="text-sm text-center mt-2">
                            {item.match?.teams?.[0].team?.name}
                          </div>
                        </div>

                        <div className="text-xl mx-4">vs</div>

                        <div>
                          <img
                            src={item.match?.teams?.[1].team?.flag}
                            alt=""
                            className="object-cover w-[60px] h-auto rounded-md"
                          />
                          <div className="text-sm text-center mt-2">
                            {item.match?.teams?.[1].team?.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold">
                        {!item.teamId
                          ? "Match null"
                          : item.teamId === item.match?.teams?.[0]?.teamId
                          ? item.match.teams[0].team.name
                          : item.match.teams[1].team.name}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div>
                        {item.bonusChoice === 1
                          ? item.match?.bonusChoiceA
                          : item.match?.bonusChoiceB}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div>
                        {item.match?.correctBonusChoice && (
                          <p>
                            Validé:
                            <span
                              className={`ml-2 ${
                                item.validated
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {!item.match?.correctBonusChoice
                                ? "-"
                                : item.bonusValidated
                                ? "Oui"
                                : "Non"}
                            </span>
                          </p>
                        )}

                        {item.match?.correctBonusChoice && (
                          <p>
                            Bonus:
                            <span
                              className={`ml-2 ${
                                item.validated
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {!item.match?.correctBonusChoice
                                ? "-"
                                : item.bonusValidated
                                ? "Oui"
                                : "Non"}
                            </span>
                          </p>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {status === STATUS.LOADING ? (
              <>
                <LoadingData />
              </>
            ) : teams.items.length === 0 ? (
              <div className="text-base font-serif text-center my-5">
                Aucun pronostic
              </div>
            ) : null}

            <div className="mt-5">
              <ReactPaginate
                breakLabel="..."
                nextLabel="Next >"
                onPageChange={(e) => {
                  setPage(e.selected + 1);
                }}
                pageRangeDisplayed={5}
                pageCount={teams.totalPages}
                previousLabel="< Prev"
                renderOnZeroPageCount={null}
                containerClassName="flex items-center justify-center"
                pageClassName="text-sm p-2 rounded-full w-6 h-6 flex items-center justify-center mr-3"
                previousClassName="mr-4 text-sm text-primary"
                nextLinkClassName="ml-4 text-sm text-primary"
                activeClassName="bg-primary text-white font-bold"
              />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
