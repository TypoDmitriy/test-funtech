import React from 'react';
import {motion, Transition} from "framer-motion";
import {TextElement} from "common/TextElement";
import {FacebookIcon, InIcon, InstIcon, TwitterIcon} from "assets/icons";
import {ImgButton} from "common/ImgButton";
import {Button} from "common/Button";

const list = ["Discover", "creators", "Sell", "Stats"]
const icons = [<InstIcon />, <InIcon />, <FacebookIcon />, <TwitterIcon />]

const config = {
  initial: {
    x: "100vw",
  },
  animate: {
    x: 0,
    opacity: 1
  },
  transition: {
    delay: 0.5,
    x: {
      duration: 0.3,
    },
  } as Transition
};

export const Drawer = () => {

  return (
    <motion.div
      initial={config.initial}
      animate={config.animate}
      transition={config.transition}
    >
      <div className="drawer-container">
        <div className="list">
          {list.map((label, i) => (
            <TextElement variant="link-accent-inter" style={{marginTop: i !== 0 ? 20 :0}}>{label}</TextElement>
          ))}
        </div>
        <div className="links">
          {icons.map((icon, i) => (
            <ImgButton key={i}>
              {icon}
            </ImgButton>
          ))}
        </div>
        <Button variant="contained" className="wallet-btn">
          <TextElement variant="button-accent-inter">
            Explore More
          </TextElement>
        </Button>
      </div>
    </motion.div>
  );
};

