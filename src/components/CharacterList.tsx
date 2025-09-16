import { useState } from "react";
import { CharacterCard } from "./CharacterCard";
import {useCharactersQuery} from "../hooks/useCharacterQuery.ts";

export const CharacterList = () => {
    const [page, setPage] = useState(1);
    const [name, setName] = useState("");
    const { data, isLoading, isError, error } = useCharactersQuery(page, name);

    if (isLoading) return <p className="text-center mt-6">Loading...</p>;
    if (isError) return <p className="text-center mt-6 text-red-500">{(error as Error).message}</p>;

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="flex items-center gap-2 mb-6">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={name}
                    onChange={(e) => {
                        setPage(1);
                        setName(e.target.value);
                    }}
                    className="border rounded-xl px-3 py-2 flex-1"
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {data?.results.slice(0, 10).map((char) => (
                    <CharacterCard key={char.id} character={char} />
                ))}
            </div>

            <div className="flex justify-center items-center gap-4 mt-8">
                <button
                    disabled={!data?.info.prev}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-4 py-2 bg-gray-200 rounded-xl disabled:opacity-50"
                >
                    Prev
                </button>
                <span>Page {page}</span>
                <button
                    disabled={!data?.info.next}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-4 py-2 bg-gray-200 rounded-xl disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
};
