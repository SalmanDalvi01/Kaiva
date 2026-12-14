import React from 'react'
import { useState } from "react";
import ProfileContext from "./ProfileContext";

function ProfileProvider({children}) {

    const [profileData, setProfileData] = useState({
      name: "Salman Dalvi",
      email: "salmandalvi185@gmail.com"});

    const [profileImage, setProfileImage] = useState(null);

  return (
    <>
      <ProfileContext.Provider
      value={{
        profileData,
        setProfileData,

        profileImage,
        setProfileImage,
      }}
    >
      {children}
    </ProfileContext.Provider>
    </>
  )
}

export default ProfileProvider
