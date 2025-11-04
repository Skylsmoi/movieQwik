import { component$, Slot } from '@builder.io/qwik'
import type { RequestHandler } from '@builder.io/qwik-city';
import {PrismaClient} from "@prisma/client";
import Header from '../components/header'
import Footer from '../components/footer'
import Menu from '../components/menu'

import { useGetUsers } from "./users"
export { useGetUsers }

export const onRequest: RequestHandler = async (request) => {
  console.log('request.url.pathname', request.url.pathname)
  if (
    request.url.pathname === '/' ||
    request.url.pathname === '/login' || request.url.pathname === '/login/'
  ) {
    return
  }

  const prisma = new PrismaClient()
  const userList = await prisma.user.findMany()
  const loggedUsed = userList.find(u => u.isLoggedIn)

  if (loggedUsed === undefined) {
    throw request.redirect(308, '/login');
  }
};

export default component$(() => {
  return (
    <>
      <Header />
      <Menu />
      <Slot />
      <Footer />
    </>
  );
});
