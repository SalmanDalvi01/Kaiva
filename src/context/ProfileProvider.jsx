import React from "react";
import { useState, useEffect } from "react";
import ProfileContext from "./ProfileContext";

function ProfileProvider({ children }) {
  const [profileData, setProfileData] = useState({
    name: "Salman Dalvi",
    email: "salmandalvi185@gmail.com",
  });

  const [profileImage, setProfileImage] = useState(() => {
    return localStorage.getItem("kaiva_profile_image") || null;
  });


  useEffect(() => {
  if (profileImage) {
    localStorage.setItem(
      "kaiva_profile_image",
      profileImage
    );
  }
}, [profileImage]);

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
  );
}

export default ProfileProvider;
