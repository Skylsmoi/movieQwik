import { component$, useTask$ } from '@builder.io/qwik';
import { routeAction$, zod$, z, Form, useNavigate } from "@builder.io/qwik-city";
import { PrismaClient } from "@prisma/client";

export const useLogin = routeAction$(
  async (data, { fail, redirect }) => {
    const prisma = new PrismaClient()

    const user = await prisma.user.findUnique({
      select: { id: true, login: true },
      where: { login: data.login, password: data.password }
    })

    if (user) {
      await prisma.user.updateMany({ data: { isLoggedIn: false } })
      await prisma.user.update({
        where: { id: user.id },
        data: { isLoggedIn: true }
      })

      throw redirect(302, '/movieTodo')
    }

    return fail(
      400,
      { code: 100, message: 'Invalid login or password' }
    )
  },
  zod$({
    login: z.string(),
    password: z.string(),
  }),
)

export default component$(() => {
  const loginAction = useLogin()

  // INFO - CH - 2025-11-04 - Alternative way to redirect. Prefer redirect from server response
  // const nav = useNavigate();
  // useTask$(({ track }) => {
  //   track(() => loginAction.value);
  //   console.log('in useTask loginAction.value', loginAction.value)
  //   if (loginAction.value?.success) {
  //     nav('/movieTodo')
  //   }
  // })

  return (
    <Form action={loginAction}>
      <label>
        Login

        <input
          class="border-1 border-solid"
          name="login"
          value={loginAction.formData?.get("login")}
        />
      </label>

      <label>
        Password

        <input
          class="border-1 border-solid"
          name="password"
          type="password"
          value={loginAction.formData?.get("password")}
        />
      </label>

      <button type="submit">Login</button>

      {loginAction.value?.failed === true && (
        <div>Invalid login or password</div>
      )}
    </Form>
  )
});
