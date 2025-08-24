import type  { MoonPhaseInfo, MoonApiResponse } from "../types/moon";

export async function fetchMoonData(date:string):Promise<MoonPhaseInfo>{
        const response = await fetch(`https://api.apiverve.com/v1/moonphases?date=${date}`, {
          method: 'GET',
          headers: {
            'X-API-Key': import.meta.env.VITE_KEY,
            'Content-Type': 'application/json',
          },
        });

        const data: MoonApiResponse = await response.json();
        const info: MoonPhaseInfo  = data.data
        console.log(info)
        return info;
     
}