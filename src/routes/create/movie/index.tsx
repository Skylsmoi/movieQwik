import { component$ } from "@builder.io/qwik";
import { routeAction$, zod$, z, Form } from "@builder.io/qwik-city";
import { PrismaClient } from "@prisma/client";

export const useCreateMovie = routeAction$(
  async (data) => {
    const prisma = new PrismaClient();
    data.year = Number(data.year);
    const movie = await prisma.movie.create({
      data,
    });
    return movie;
  },
  zod$({
    title: z.string(),
    year: z.coerce.number(),
    posterUrl: z.string(),
  }),
);

export default component$(() => {
  const createMovieAction = useCreateMovie();
  console.log(createMovieAction);
  return (
    <section>
      <h1>Create Movie</h1>
      <Form action={createMovieAction} class="flex flex-col gap-4">
        <label>
          Title

          <input
            class="border-1 border-solid"
            name="title"
            value={createMovieAction.formData?.get("title")}
          />
        </label>

        <label>
          Year

          <input
            class="border-1 border-solid"
            name="year"
            type="number"
            value={createMovieAction.formData?.get("year")}
          />
        </label>

        <label>
          posterUrl

          <input
            class="border-1 border-solid"
            name="posterUrl"
            value={createMovieAction.formData?.get("posterUrl")}
          />
        </label>

        <button type="submit">
          Create
        </button>
      </Form>
      {createMovieAction.value && createMovieAction.status === 200 && (
        <div>
          <h2>Movie created successfully!</h2>
        </div>
      )}
    </section>
  );
});
