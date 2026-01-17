import React, {useEffect, useState} from 'react';
import {FacebookIcon, InIcon, InstIcon, LogoIcon, TwitterIcon} from "assets/icons";
import {TextElement} from "common/TextElement";
import {ImgButton} from "common/ImgButton";

const links = ["Privacy Policy", "Term & Conditions", "About Us", "Contact"]
const icons = [<InstIcon />, <InIcon />, <FacebookIcon />, <TwitterIcon />]

export const Bottom = () => {

  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const resize = () => {
      setWidth(window.innerWidth)
    }
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])

  const messengersComponent = (
    <div className="messengers">
    {icons.map((icon, i) => (
      <ImgButton key={i}>
        {icon}
      </ImgButton>
    ))}
  </div>
  )

  const linksComponent = (
    <div className="links">
      {links.map(link => (
        <ImgButton>
          <TextElement variant="link-inter">
            {link}
          </TextElement>
        </ImgButton>
      ))}
    </div>
  )

  return (
    <div className="bottom-container">
      <div className="bottom">
        <div className="link-container">
          <div className="logo-container">
            <LogoIcon />
            <TextElement variant="title-logo" component="h4">
              DiveSea
            </TextElement>
          </div>
          {width > 375 ? linksComponent : messengersComponent}
        </div>
        {width < 375 && linksComponent}

        <div className="line"/>
        <div className="messengers-container">
          <TextElement variant="label-accent-inter">
            © 2023{width < 375 && " DiveSea All Rights Reserved."}
          </TextElement>
          {width > 375 && messengersComponent}
        </div>
      </div>
    </div>
  );
};

