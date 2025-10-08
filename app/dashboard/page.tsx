"use client";
import { getStats } from "@/api/admin";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import React, {useEffect, useState} from "react";

interface StatsData {
  totalUsers: number;
  totalMatches: number;
  totalTeams: number;
  // Add other properties as needed from the getStats response
}

export default function DashboardHome() {
  const [stats, setStats] = useState<StatsData | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await getStats();
        if (data.success) {
          setStats(data.data);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <DashboardLayout>
      <div>
        <div className="text-3xl">Tableau de bord</div>
      </div>
      <div className="grid grid-cols-3 gap-8">
        <div className="bg-gray-300 items-center text-center rounded-sm px-8 py-5">
          <p className="text-[30px] mb-5">Utilisateurs</p>
          {stats && <span className="text-primary text-lg font-black">{stats.totalUsers}</span>}
        </div>
        <div className="bg-gray-300 items-center text-center rounded-sm px-8 py-5">
          <p className="text-[30px] mb-5">Equipes</p>
          {stats && <span className="text-primary text-lg font-black">{stats.totalMatches}</span>}
        </div>
        <div className="bg-gray-300 items-center text-center rounded-sm px-8 py-5">
          <p className="text-[30px] mb-5">Matchs</p>
          {stats && <span className="text-primary text-lg font-black">{stats.totalTeams}</span>}
        </div>
        {/* Add more grid elements for other stats if needed */}
      </div>
    </DashboardLayout>
  );
}
