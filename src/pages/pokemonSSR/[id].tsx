// src/pages/pokemonSSR/[id].tsx
import { Card, Image } from "@chakra-ui/react";
import Link from "next/link";

interface Pokemon {
    name: string;
    image: string;
    number: string;
    classification: string;
    types: string[];
}

interface PageProps {
    pokemon: Pokemon;
    generatedAt: string; // hora en que se generó esta página
}

export default function PokemonDetailISR({ pokemon, generatedAt }: PageProps) {
    return (
        <>
            <p><strong>ISR</strong> • Generado: {new Date(generatedAt).toLocaleString()}</p>

            <Card.Root maxW="md" overflow="hidden">
                <Image src={pokemon.image} alt={pokemon.name} />
                <Card.Body gap="2">
                    <Card.Title>
                        {pokemon.number} {pokemon.name}
                    </Card.Title>
                    <Card.Description>
                        {pokemon.types.join(", ")}
                        <br />
                        {pokemon.classification}
                    </Card.Description>
                </Card.Body>
            </Card.Root>

            <p style={{ marginTop: 16 }}>
                <Link href="/pokemonSSR">Volver al listado SSR</Link>
            </p>
        </>
    );
}

export async function getStaticProps({ params }: { params: { id: string } }) {
    const query = `
    query pokemonDetail($id: String){
      pokemon(id: $id){
        name
        image
        number
        classification
        types
      }
    }
  `;

    const res = await fetch("https://graphql-pokemon2.vercel.app/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables: { id: params.id } }),
    });

    const json = await res.json();
    const pokemon = json?.data?.pokemon;

    if (!pokemon) {
        return { notFound: true, revalidate: 60 };
    }

    return {
        props: {
            pokemon,
            generatedAt: new Date().toISOString(),
        },
        revalidate: 60, // ISR: re-genera en segundo plano cada 60s
    };
}

export async function getStaticPaths() {
    // No pre-generamos. Se genera la primera vez que se visita.
    return { paths: [], fallback: "blocking" };
}
