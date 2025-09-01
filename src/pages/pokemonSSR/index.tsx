// src/pages/pokemonSSR.tsx
import { useMemo, useState } from "react";
import Link from "next/link";
import { Avatar, Button, Card } from "@chakra-ui/react";

interface Pokemon {
    id: string;
    number: string;
    name: string;
    types: string[];
    maxCP: number;
    maxHP: number;
    image: string;
}

interface PageProps {
    pokemons: Pokemon[];
    generatedAt: string;
}

export default function PokemonSSR({ pokemons, generatedAt }: PageProps) {
    const [search, setSearch] = useState("");
    const filtered = useMemo(
        () => pokemons.filter(p => p.name.toLowerCase().includes(search.toLowerCase())),
        [pokemons, search]
    );

    return (
        <>
            <p><strong>SSR</strong> • Generado: {new Date(generatedAt).toLocaleString()}</p>

            <div>
                <label>Search the pokemon: </label>
                <input type="search" onChange={(e) => setSearch(e.target.value)} />
            </div>

            {filtered.map((pokemon) => (
                <Card.Root key={pokemon.id} width="320px">
                    <Card.Body gap="3">
                        <Avatar.Root size="xl" shape="rounded">
                            <Avatar.Image src={pokemon.image} />
                        </Avatar.Root>
                        <Card.Title mt="2">{pokemon.name}</Card.Title>
                        <Card.Description>{pokemon.types.join(", ")}</Card.Description>
                    </Card.Body>
                    <Card.Footer justifyContent="flex-end">
                        <Link href={`/pokemonSSR/${pokemon.id}`}>
                            <Button>Ir al detalle</Button>
                        </Link>
                    </Card.Footer>
                </Card.Root>
            ))}
        </>
    );
}

export async function getServerSideProps() {
    const query = `
    query listPokemons($numberPokemons: Int!){
      pokemons(first: $numberPokemons){
        id number name types maxCP maxHP image
      }
    }
  `;
    const variables = { numberPokemons: 20 };

    try {
        const res = await fetch("https://graphql-pokemon2.vercel.app/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query, variables }),
        });
        const data = await res.json();

        return {
            props: {
                pokemons: data?.data?.pokemons ?? [],
                generatedAt: new Date().toISOString(),
            },
        };
    } catch {
        return {
            props: {
                pokemons: [],
                generatedAt: new Date().toISOString(),
            },
        };
    }
}
