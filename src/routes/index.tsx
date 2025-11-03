import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Link } from '@builder.io/qwik-city';

export default component$(() => {
  return (
    <>
      <h1 class="text-4xl pb-5">Hi 👋</h1>

      <div class="text-xl pb-5">
        Can't wait to see what you build with qwik!
        <br />
        Happy coding.
      </div>

      <div class="flex flex-col gap-4">
        <Link href="/joke">&gt; Joke démo</Link>
        <Link href="/movieTodo">&gt; Movie Todo</Link>
        <Link href="/create/movie">&gt; Create Movie</Link>
      </div>
    </>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
