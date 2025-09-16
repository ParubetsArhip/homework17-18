
import api from "../api/axios.ts";

export interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    image: string;
}

export interface CharactersResponse {
    info: {
        count: number;
        pages: number;
        next: string | null;
        prev: string | null;
    };
    results: Character[];
}

export const CharacterService = {
    async getCharacters(page: number = 1, name: string = "") {
        const { data } = await api.get<CharactersResponse>("/character", {
            params: { page, name },
        });
        return data;
    },
};
