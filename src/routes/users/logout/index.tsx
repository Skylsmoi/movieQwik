import { component$ } from '@builder.io/qwik';
import type { RequestHandler } from '@builder.io/qwik-city';
import {PrismaClient} from "@prisma/client";

export const onRequest: RequestHandler = async (request) => {
  // request.headers.set('Cache-Control', 'private');
  // if (request.query.get('format') === 'json') {
  //   request.json(200, { message: 'Hello World' });
  // }

  const prisma = new PrismaClient()
  await prisma.user.updateMany({ data: { isLoggedIn: false } })

  throw request.redirect(302, '/')
};

// export default component$(() => {
//   return <h1>Hello World</h1>;
// });
