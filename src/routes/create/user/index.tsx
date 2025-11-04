import { component$ } from "@builder.io/qwik";
import { routeAction$, zod$, z, Form } from "@builder.io/qwik-city";
import { PrismaClient } from "@prisma/client";

export const useCreateUser = routeAction$(
  async (data) => {
    const prisma = new PrismaClient();

    data.isLoggedIn = false
    const user = await prisma.user.create({
      data,
    });
    return user;
  },
  zod$({
    login: z.string(),
    password: z.string(),
    isLoggedIn: z.coerce.boolean(),
  }),
);

export default component$(() => {
  const createUserAction = useCreateUser();
  return (
    <section>
      <h1>Create User</h1>
      <Form action={createUserAction}>
        <label>
          Login
          <input name="login" value={createUserAction.formData?.get("login")} />
        </label>

        <label>
          Password
          <input name="password" value={createUserAction.formData?.get("password")} />
        </label>
        <button type="submit">Create</button>
      </Form>
      {createUserAction.value && (
        <div>
          <h2>User created successfully!</h2>
        </div>
      )}
    </section>
  );
});
