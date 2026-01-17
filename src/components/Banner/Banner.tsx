import React from 'react';
import {TextElement} from "common/TextElement";
import {Button} from "common/Button";
import {ImageBannerIcon} from "assets/icons";

export const Banner = () => {

  return (
    <div className="banner-container">
      <div className="banner">
        <div className="left">
          <TextElement component="h4" variant="title-accent-poppins">
            Create and Sell NFTs
          </TextElement>
          <TextElement variant="subtitle-accent-poppins">
            World’s Largest NFT Place
          </TextElement>
          <div className="buttons">
            <Button variant="contained" className="left-btn">
              <TextElement variant="button-poppins">
                Explore More
              </TextElement>
            </Button>
            <Button variant="outlined" className="right-btn">
              <TextElement variant="button-poppins">
                Sell Artwork
              </TextElement>
            </Button>
          </div>
        </div>
        <ImageBannerIcon  />
      </div>
    </div>
  );
};

