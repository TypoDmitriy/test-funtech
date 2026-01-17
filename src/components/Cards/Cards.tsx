import React, {MouseEvent, useEffect, useRef, useState} from 'react';
import {TextElement} from "common/TextElement";
import {useAppSelector} from "store/hooks/hooks";
import {Card} from "components/Cards/Card";
import {LineIcon} from "assets/icons";

export const getRandomMs = (): number => {
  const minHours = 4;
  const maxHours = 8;
  const randomHours = Math.random() * (maxHours - minHours) + minHours;
  const hoursInMs = randomHours * 60 * 60 * 1000;
  return Math.round(hoursInMs);
};

export const Cards = () => {
  const {cards} = useAppSelector(state => state.general)
  const [time, setTime] = useState<number>(getRandomMs())
  const [isMoving, setIsMoving] = useState<boolean>(false)
  const [positionScroll, setPositionScroll] = useState<number | null>(null)

  const containerRef = useRef<HTMLDivElement>(null)
  const moving = (event: any) => {
    const container = containerRef.current
    if (!container || positionScroll === null) return
    const {clientX} = event
    const shiftX = positionScroll - clientX
    container.scrollLeft += shiftX
    setPositionScroll(clientX)
  }

  const mouseup = () => {
    setIsMoving(false)
    setPositionScroll(null)
  }

  const mouseDown = (event: MouseEvent) => {
    setPositionScroll(event.clientX)
    setIsMoving(true)
  }

  useEffect(() => {
    if (!isMoving) return
    window.addEventListener("mousemove", moving)
    window.addEventListener("mouseup", mouseup)
    return () => {
      window.removeEventListener("mousemove", moving)
      window.removeEventListener("mouseup", mouseup)
    }
  }, [isMoving, positionScroll])

  useEffect(() => {
    let interval = setInterval(() => {
      setTime(prevState => prevState - 1000)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const clickHandler = (op: "<" | ">") => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const {scrollLeft} = container;
    const scrollAmount = 300;
    const left = op === ">" ? scrollLeft + scrollAmount : scrollLeft - scrollAmount

    container.scrollTo({
      left,
      behavior: 'smooth'
    });
  };

  return (
    <div className="cards-container">
      <TextElement variant="subtitle-poppins" component="h4">
        Weekly - Top NFT
      </TextElement>
      <div className="cards" onMouseDown={mouseDown} ref={containerRef}>
        {cards.map(card => <Card card={card} time={time} key={card.id}/>)}
      </div>
      <div className="buttons">
        <button onClick={() => clickHandler("<")}>
          <LineIcon/>
        </button>
        <div/>
        <button onClick={() => clickHandler(">")}>
          <LineIcon style={{ transform: 'rotate(180deg)' }} />
        </button>
      </div>
    </div>
  );
};

