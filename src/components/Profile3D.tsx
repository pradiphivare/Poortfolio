import React from 'react';
import profile from '../assets/pradip.jpg';

export default function Profile3D() {
  return (
    <div className="profile-3d-wrapper">
      <div className="scene">
        <div className="cube">
          <div className="cube__face cube__face--front">
            <img src={profile} alt="Pradip Hivare" className="rounded-lg object-cover w-full h-full" />
          </div>
          <div className="cube__face cube__face--back" />
          <div className="cube__face cube__face--right" />
          <div className="cube__face cube__face--left" />
          <div className="cube__face cube__face--top" />
          <div className="cube__face cube__face--bottom" />
        </div>
      </div>
    </div>
  );
}
