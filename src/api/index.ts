import axios from "axios";

const instance = axios.create()
export const getCards = () => {
  return instance.get<CardType[]>("https://api.coingecko.com/api/v3/nfts/list");
}

export const getInfo = (id: string) => {
  return instance.get<any>(`https://api.coingecko.com/api/v3/nfts/${id}`);
}

export const getImage = (url: string) => {
  return instance.get<any>(url);
}

export interface CardType {
  asset_platform_id: string;
  contract_address: string;
  id: string;
  name: string;
  symbol: string;
  image?: string;
}