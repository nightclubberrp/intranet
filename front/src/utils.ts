import { CachePolicies } from 'use-http';

export const noCache = {
  cachePolicy: CachePolicies.NO_CACHE
};

export interface User {
  id: number;
  steam: string;
  name: string;
}

export interface Mafia {
  id: number;
  name: string;
  members: number;
  approved: boolean;
}

export enum MafiaRank {
  Miembro = 1,
  Jefe = 2
}

export interface MafiaMember extends User {
  rank: MafiaRank;
}