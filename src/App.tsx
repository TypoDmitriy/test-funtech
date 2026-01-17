import React, {useEffect} from 'react';
import {useAppDispatch, useAppSelector} from "store/hooks/hooks";
import {getCardsTC} from "store/reducers/general-reducer";
import {Header} from "components/Header";
import {General} from "components/General/General";
import {Cards} from "components/Cards/Cards";
import {Banner} from "components/Banner/Banner";
import {Bottom} from "components/Bottom/Bottom";
import {Drawer} from "components/Drawer";

function App() {
  const dispatch = useAppDispatch();
  const {isDrawer} = useAppSelector(state => state.general)

  useEffect(() => {
    dispatch(getCardsTC())
  }, [])

  return (
    <div>
      <Header/>
      {!isDrawer ? (
        <div style={{overflowX: "hidden", overflowY: "auto"}} className='container'>
          <General/>
          <Cards/>
          <Banner/>
          <Bottom/>
        </div>
      ) : (
        <Drawer/>
      )}
    </div>
  );
}

export default App;
