import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AppThunk} from "store/store";
import {CardType, getCards} from "api/index";


type SliceState = {
  cards: CardType[];
  isDrawer: boolean;
};

const initialState: SliceState = {
  cards: [],
  isDrawer: false
};

const slice = createSlice({
  name: 'general',
  initialState,
  reducers: {
    setCards(state: SliceState, action: PayloadAction<CardType[]>) {
      state.cards = action.payload;
    },
    setIsDrawer(state: SliceState, action: PayloadAction<boolean>) {
      state.isDrawer = action.payload;
    },
  },
});

export const generalReducer = slice.reducer;
export type GeneralActionsType =
  | ReturnType<typeof setIsDrawer>
  | ReturnType<typeof setCards>;

export const {
  setCards,
  setIsDrawer
} = slice.actions;


export const getCardsTC =
  (): AppThunk =>
    async (dispatch) => {
      try {
        const res = await getCards()
        dispatch(setCards(res.data))
      } catch (e) {
        console.log('Ошибка:', e);
      }
    }


    