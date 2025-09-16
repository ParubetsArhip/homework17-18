import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {CharacterService} from "../services/CharacterService.ts";

export const useCharactersQuery = (page: number, name: string) => {
    return useQuery({
        queryKey: ["characters", page, name],
        queryFn: () => CharacterService.getCharacters(page, name),
        placeholderData: keepPreviousData,
    });
};
