
import type {Character} from "../services/CharacterService.ts";

interface Props {
    character: Character;
}

export const CharacterCard = ({ character }: Props) => {
    return (
        <div className="p-4 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <img
                src={character.image}
                alt={character.name}
                className="w-full h-48 object-cover rounded-xl mb-3"
            />
            <h2 className="text-lg font-bold">{character.name}</h2>
            <p className="text-gray-600">Status: {character.status}</p>
            <p className="text-gray-600">Species: {character.species}</p>
        </div>
    );
};
