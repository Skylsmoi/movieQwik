import {
  component$,
} from '@builder.io/qwik';
import {
  routeLoader$,
} from '@builder.io/qwik-city';
import { PrismaClient } from '@prisma/client'

export const useMovie = routeLoader$(async () => {
  const prisma = new PrismaClient();
  const movieList = await prisma.movie.findMany();
  return movieList as {
    id: number;
    title: string;
    year: number;
    posterUrl: string;
  }[];
});

export default component$(() => {
  const movieList = useMovie();
  return (
    <section class="section bright">
      <div class="movieList flex flex-row gap-4">
        {movieList.value.map(movie => (
          <div
            class="border-1 border-solid rounded-md p-1"
            key={movie.id}
          >
            <img src={movie.posterUrl || ""} width="200" height="350" alt="" />
            <div>{movie.title}</div>
            <div>{movie.year}</div>
          </div>
        ))}
      </div>
    </section>
  );
});
