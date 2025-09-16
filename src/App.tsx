import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {CharacterList} from "./components/CharacterList.tsx";

const queryClient = new QueryClient();

export default function App() {
	return (
        <QueryClientProvider client={queryClient}>
            <div className="min-h-screen bg-gray-100">
                <h1 className="text-3xl font-bold text-center py-6">Rick and Morty Characters</h1>
                <CharacterList />
            </div>
        </QueryClientProvider>
	)
}

