import Link from "next/link";
import { ListPokemons } from "./ListPokemons";

export default function Home() {
  return (
    <div>
      <h1>Listado (CSR)</h1>
      <ListPokemons />

      <hr />
      <p>
        Ver versión <strong>SSR</strong>:{" "}
        <Link href="/pokemonSSR">/pokemonSSR</Link>
      </p>
    </div>
  );
}
