import { defineMiddleware } from "astro/middleware";
import getSessionOrRedirect from "./utils/getSessionOrRedirect";

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  const isProtected = pathname.startsWith("/dashboard"); // || pathname.startsWith("/app");

  if (!isProtected) {
    return next();
  }

  const result = await getSessionOrRedirect(context);

  if ("redirect" in result) {
    return result.redirect;
  }

  context.locals.session = result.session;

  return next();
});
