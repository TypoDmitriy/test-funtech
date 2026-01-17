import React from 'react';
import {TextElement} from "common/TextElement";
import {Button} from "common/Button";
import {ArrowIcon, Image1Icon, Image2Icon, PointsIcon} from "assets/icons";
import {Animation} from "./Animation"

const list = [{title: "430K+", label: "Art Works"}, {title: "159K+", label: "Creators"}, {
  title: "87K+",
  label: "Collections"
}]

export const General = () => {
  return (
    <div className="general">
      <div className="left">
        <div className="line-container">
          <div className="line-block">
            <div/>
            <TextElement variant="label-accent">
              OVER 1M CREATORS
            </TextElement>
          </div>
        </div>

        <Animation koef={1}>
          <TextElement variant="title-poppins" className="title" component="h1">
            Discover And Create NFTs
          </TextElement>
        </Animation>

        <Animation koef={2}>
          <div style={{display: 'inline'}}>
            <TextElement variant="subtext-inter" className="label">
              Discover, Create and Sell NFTs On Our NFT Marketplace With Over Thousands Of NFTs And Get a
            </TextElement>
            <TextElement variant="subtext-accent-inter" style={{display: 'inline'}} component="span">
              $20 bonus
            </TextElement>
            <TextElement variant="subtext-inter" style={{display: 'inline'}}>
              .
            </TextElement>
          </div>
        </Animation>

        <Animation koef={3}>
          <div className="buttons">
            <Button variant="contained" className="explore-more-btn">
              <TextElement variant="button-accent-poppins">
                Explore More
              </TextElement>
            </Button>
            <Button variant="outlined" className="create-nft-btn">
              <TextElement variant="button-accent-poppins">
                create NFT
              </TextElement>
            </Button>
          </div>
        </Animation>

        <Animation koef={4}>
          <div className="statistics">
            {list.map(item => (
              <div>
                <TextElement variant="subtitle-public-sans" component="h5">
                  {item.title}
                </TextElement>
                <TextElement variant="subtitle-accent-public-sans">
                  {item.label}
                </TextElement>
              </div>
            ))}
          </div>
        </Animation>
      </div>

      <div className="right" >
        <Animation type="img" koef={1}>
          <Image1Icon className="image1-svg"/>
        </Animation>

        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
          <div style={{display: 'flex'}}>
            <Animation type="img" koef={3} isArrow>
              <ArrowIcon className="arrow-svg"/>
            </Animation>
            <PointsIcon/>
          </div>
          <Animation type="img" koef={2}>
            <Image2Icon className="image2-svg"/>
          </Animation>
        </div>
      </div>
    </div>
  );
};

