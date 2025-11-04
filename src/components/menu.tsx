import { component$ } from '@builder.io/qwik';
import {Link} from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <div class="flex flex-row gap-10 py-5">
      <Link class="hover:underline underline-offset-5" href="/joke">Joke démo</Link>
      <Link class="hover:underline underline-offset-5" href="/movieTodo">Movie Todo</Link>
      <Link class="hover:underline underline-offset-5" href="/create/movie">Create Movie</Link>
      <Link class="hover:underline underline-offset-5" href="/users/logout">Logout</Link>
    </div>
  );
});
