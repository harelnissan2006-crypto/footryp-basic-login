export interface Meetup{
    id: number;
    matchId: number;
    creatorUserId: number;
    location: string;
    participants: number[];
    date: string;
    time: string;
}