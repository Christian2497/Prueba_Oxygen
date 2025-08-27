/* // pages/tu-pagina.tsx
import { GetServerSideProps } from 'next';

// Define la estructura del objeto de datos que esperas de GraphQL
interface ListPokemons {
    // ... propiedades de tu objeto de datos
    pokemons: string;
}

// Define la estructura de las variables de tu query
interface Variables {
    numberPokemons: number;
}

export const getServerSideProps: GetServerSideProps<ListPokemons, Variables> = async (context) => {
    const miVariable = 20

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
            `;

    const variables: Variables = {
        numberPokemons: miVariable,
    };

    const response = await fetch('https://graphql-pokemon2.vercel.app/', { // Reemplaza con tu endpoint
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { data } = await response.json();
    console.log(data, "DATA")

    return {
        props: {
            pokemons: data,
        },
    };
};

const MiPagina = ({ pokemons }) => {
    return (
        <div>
            <h1>{pokemons}</h1>
        </div>
    );
};

export default MiPagina; */