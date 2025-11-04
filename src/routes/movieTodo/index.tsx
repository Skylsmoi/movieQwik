import {
  component$,
} from '@builder.io/qwik';
import {
  Link, routeAction$,
  routeLoader$,
} from '@builder.io/qwik-city';
import { PrismaClient } from '@prisma/client'

export const useMovie = routeLoader$(async () => {
  const prisma = new PrismaClient();
  const movieList = await prisma.movie.findMany();
  return movieList.map(m => ({...m, isSeen: true})) as {
    id: number;
    title: string;
    year: number;
    posterUrl: string;
    isSeen: boolean;
  }[];
});

export const useSetUserMoveSeen = routeAction$(async data => {
  const prisma = new PrismaClient();
  const userMovieSeen = {
    movieId: data.movieId,
    userId: data.userId,
    isSeen: data.isSeen,
  }
})

export default component$(() => {
  const movieList = useMovie();
  const setUserMovieSeenAction = useSetUserMoveSeen();
  return (
    <section class="section bright">
      <div class="movieList flex flex-row gap-4">
        {movieList.value.length <= 0
          ? (
            <div>
              No movie found <br />
              <Link href="/create/movie">
                <button>Create the first movie</button>
              </Link>
            </div>
          )
          : movieList.value.map(movie => (
            <div
              class="border-1 border-solid rounded-md p-1"
              onClick$={async () => {
                const { value } = await setUserMovieSeenAction.submit({
                  movieId: movie.id,
                  userId: 1,
                  isSeen: !movie.isSeen,
                })
              }}
              key={movie.id}
            >
              <img src={movie.posterUrl || ""} width="200" height="350" alt="" />
              <div>{movie.title}</div>
              <div>{movie.year}</div>
            </div>
          ))
        }
      </div>
    </section>
  );
});
