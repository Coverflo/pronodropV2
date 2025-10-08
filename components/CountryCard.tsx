"use client";
import React, { useState } from 'react';

const CountryCard: React.FC<{ country: string; flag: string; points: number, teamId: any, checked: boolean, betTeamId: string | null, matchNull: boolean | undefined }> = ({ country, flag, points, teamId, checked, betTeamId, matchNull }) => {
  return (
  
    <div
      id={teamId}
      className={`font-sans `}
      style={{
        width: '6.5rem',
        cursor: 'pointer',
      }}
    >
      <div className={`border-2 rounded-xl p-1 px-2 mb ${checked || betTeamId === teamId || matchNull === true ? 'border-green-400' : 'border-gray-300'}`}>
        <h2 className="text-center font-semibold mb-2" style={{ fontSize: '0.5rem' }}>
          {country}
        </h2>
        <img src={flag} alt={`${country} Flag`} style={{ width: '10rem', height: '3rem' }} className="mb-2" />
      </div>
      <p className="text-xs font-semibold text-center text-points">{points} pts</p>
    </div>
  );
};

export default CountryCard;
