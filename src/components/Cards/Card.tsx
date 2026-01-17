import React, {useMemo} from 'react';
import {CardType} from "api/index";
import {ReactComponent as Img1} from "assets/image/img2.svg";
import {ReactComponent as Img2} from "assets/image/img3.svg";
import {ReactComponent as Img3} from "assets/image/img4.svg";
import {TextElement} from "common/TextElement";
import {Button} from "common/Button";
import {EthereumIcon} from "assets/icons";


interface CardProps {
  time: number;
  card: CardType;
}

const images = [Img1, Img2, Img3]

const formatTimeFromMs = (milliseconds: number): string => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const formattedHours = hours.toString().padStart(2, '0');
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = seconds.toString().padStart(2, '0');
  return `${formattedHours}h ${formattedMinutes}m ${formattedSeconds}s`;
};

export const Card: React.FC<CardProps> = ({
                                            time,
                                            card
                                          }) => {


  const imageComponent = useMemo(() => {
    const num = Math.floor(Math.random() * 3);
    const ImageComponent = images[num];
    return <ImageComponent/>;
  }, [])

  const timeCode = useMemo(() => {
    return formatTimeFromMs(time)
  }, [time])

  const bid = useMemo(() => {
    const random = Math.random() * 1000;
    return Math.floor(random * 100) / 100;
  }, [])

  return (
    <div className="card">
      <div className="image">
        {imageComponent}
        <div>
          <TextElement variant="card-time">
            {timeCode}
          </TextElement>
        </div>
      </div>
      <TextElement variant="card-title" component="h6">
        {card.name}
      </TextElement>

      <div className="bottom">
        <div>
          <TextElement variant="card-subtitle" className="bid-label" component="h6">
            Current bid
          </TextElement>

          <div className="bid-num">
            <EthereumIcon/>
            <TextElement variant="card-number">
              {bid}
            </TextElement>
          </div>
        </div>

        <Button variant="contained" onMouseDown={e => e.stopPropagation()}>
          <TextElement variant="card-button">
            PLACE BID
          </TextElement>
        </Button>
      </div>
    </div>
  );
};

