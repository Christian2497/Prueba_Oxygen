import { Avatar, Button, Card } from "@chakra-ui/react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Pokemon {
    id: string
    number: string
    name: string
    types: string[]
    maxCP: number
    maxHP: number
    image: string
}

export const ListPokemons = () => {

    const [pokemons, setPokemons] = useState<Pokemon[]>([])
    const [loading, setLoading] = useState(true)

    const [search, setSearch] = useState("")

    const handleSearch = (e: any) => {
        setSearch(e.target.value)
    }

    const filteredPokemons = pokemons.filter(pokemon => pokemon.name.toLowerCase().includes(search.toLowerCase()))

    useEffect(() => {

        (async () => {

            try {
                const query = `
                query listPokemons($numberPokemons: Int!){
                    pokemons(first: $numberPokemons){
                        id,
                        number,
                        name,
                        weight{
                        minimum,
                        maximum
                        },
                        height{
                        minimum,
                        maximum
                        },
                        classification,
                        types,
                        resistant,
                        attacks{
                        fast{
                            name,
                            type,
                            damage
                        },
                        special{
                            name,
                            type,
                            damage
                        }
                        },
                        weaknesses,
                        fleeRate,
                        maxCP,
                        evolutions{
                        id,
                        number,
                        name,
                        types,
                        image
                        },
                        evolutionRequirements{
                        amount,
                        name
                        },
                        maxHP,
                        image
                    }
                    }
            `

                const variables = {
                    numberPokemons: 20
                }

                const response = await fetch('https://graphql-pokemon2.vercel.app/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ query, variables }),
                });

                const data = await response.json()

                setPokemons(data.data.pokemons)
            } catch {
                console.log("No se ha realizado la llamada a Graph correctamente")
            } finally {
                setLoading(false)
            }
        })()

    }, [])

    if (loading) {
        <p>Cargando...</p>
    }

    return (
        <>
            <div>
                <label >Search the pokemon:</label>
                <input type="search" id="site-search" name="searchPokemon" onChange={handleSearch} />
            </div>
            {
                filteredPokemons.length > 0 && !loading && (
                    filteredPokemons.map(pokemon => (
                        <Card.Root width="320px">
                            <Card.Body gap="3">
                                <Avatar.Root size="xl" shape="rounded">
                                    <Avatar.Image src={pokemon.image} />
                                </Avatar.Root>
                                <Card.Title mt="2">{pokemon.name}</Card.Title>
                                <Card.Description>
                                    {pokemon.types.join(",")}
                                </Card.Description>
                            </Card.Body>
                            <Card.Footer justifyContent="flex-end">
                                <Link href={`/pokemon/${pokemon.id}`}>
                                    <Button>Ir al detalle</Button>
                                </Link>

                            </Card.Footer>
                        </Card.Root>
                    ))
                )
            }
        </>
    )
}