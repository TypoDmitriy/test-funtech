import React from 'react';
import {CloseIcon, ListIcon, LogoIcon} from "assets/icons";
import {ImgButton} from "common/ImgButton";
import {TextElement} from "common/TextElement";
import {Button} from "common/Button";
import {useAppDispatch, useAppSelector} from "store/hooks/hooks";
import {setIsDrawer} from "store/reducers/general-reducer";

const list = ["Discover", "creators", "Sell", "Stats"]
export const Header = () => {
  const {isDrawer} = useAppSelector(state => state.general)

  const dispatch = useAppDispatch();

  const clickHandler = () => {
    dispatch(setIsDrawer(!isDrawer))
  }

  return (
    <div className="header">
      <div className="header-left">
        <LogoIcon/>
        <div className="header-nav">
          {list.map(title => (
            <ImgButton>
              <TextElement
                variant="link-accent-inter"
                style={{color: "rgba(96, 96, 96, 1)", textTransform: "uppercase"}}
              >
                {title}
              </TextElement>
            </ImgButton>
          ))}
        </div>
      </div>

      <div className="drawer-btn">
        <ImgButton onClick={clickHandler}>
          {isDrawer ? <CloseIcon/> : <ListIcon/>}
        </ImgButton>
      </div>

      <Button variant="contained" className="button-wallet">
        <TextElement variant="button-accent-inter">
          Connect Wallet
        </TextElement>
      </Button>
    </div>
  );
};

