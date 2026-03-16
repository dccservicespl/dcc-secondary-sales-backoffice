import { components } from "@ojb/shared";
import { filter } from "lodash";
import { Paginator } from "primeng/paginator";


export interface IFilters {
    beatName?:components['schemas']['BeatName']
    page: number;
    size: number; 

}

export interface IBeatState {
    currentBeat : components["schemas"]["BeatName"];
    paginatedList : {
        page: number;
        size: number;
        filters: IFilters;
        data: any[];
        recordCount : number;
    };
    beatDetails:{
        data: any[]
    }

}

export const BeatState : IBeatState  = {
    currentBeat : {
        id : undefined,
        beatName : undefined,

    },
    paginatedList:{
        page :1,
        size :10,
        data :[],
        recordCount:0,
        filters:{
            beatName:undefined,
            page: 1,
            size: 10,
        },
    },
    beatDetails:{
        data:[]
    }
}