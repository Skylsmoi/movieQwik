import {component$, useSignal, useTask$} from "@builder.io/qwik"
import type { DocumentHead } from "@builder.io/qwik-city"
import { Link } from '@builder.io/qwik-city'
import { useGetUsers } from './users'

export default component$(() => {
  const userList = useGetUsers()
  const loggedUser = useSignal<number>(0)

  useTask$(({ track}) => {
    track(() => userList.value)
    loggedUser.value = userList.value.find(u => u.isLoggedIn)?.id || 0
  })

  if (userList.value.length <= 0) {
    return (
      <div>
        There is no users. <br />
        <Link href="/create/user">
          <button>Create first user</button>
        </Link>
      </div>
    )
  }

  return (
    <>
      <h1 class="text-4xl pb-5">Hi 👋</h1>

      <div class="text-xl pb-5">
        Can't wait to see what you build with qwik!
        <br />
        Happy coding.
      </div>

    </>
  )
})

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
}
