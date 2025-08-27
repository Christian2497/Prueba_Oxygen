import { Card, Image } from '@chakra-ui/react';
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react';

interface Pokemon {
    name: string
    image: string,
    number: string,
    classification: string
    types: string[]
}

export default function PokemonDetail() {

    const router = useRouter();
    const { id } = router.query;

    const [pokemon, setPokemon] = useState<Pokemon>()
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        (async () => {

            try {
                const query = `
                query pokemonDetail($id: String){
                    pokemon(id: $id){
                        name,
                        image,
                        number,
                        classification,
                        types
                    }
                    }
            `

                const variables = {
                    id: id
                }

                const response = await fetch('https://graphql-pokemon2.vercel.app/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ query, variables }),
                });

                const data = await response.json()
                setPokemon(data.data.pokemon)
            } catch {
                console.log("No se ha realizado la llamada a Graph correctamente")
            } finally {
                setLoading(false)
            }
        })()
    })

    if (loading) {
        <p> Cargando...</p>
    }

    return (
        <>
            {
                pokemon && (
                    <Card.Root maxW="md" overflow="hidden">
                        <Image
                            src={pokemon.image}
                            alt={pokemon.name}
                        />
                        <Card.Body gap="2">
                            <Card.Title>{pokemon.number}  {pokemon.name}</Card.Title>
                            <Card.Description>
                                {pokemon.types.join(",")}
                                <br />
                                {pokemon.classification}
                            </Card.Description>
                        </Card.Body>
                    </Card.Root>
                )
            }
        </>
    )
}