import { Hono } from "hono";
import { showRoutes } from "hono/dev";
import { trimTrailingSlash } from "hono/trailing-slash";
import renderer from "./routes/_renderer";
import notFound from "./routes/404";
import index from "./routes/index";
import about from "./routes/about";
import feed from "./routes/feed.xml";
import page from "./routes/page/[page]";
import tag from "./routes/tags/[tag]";
import post from "./routes/post/:year/:month/[slug]";

const app = new Hono();

// Remove trailing slashes from all routes
app.use(trimTrailingSlash());
app.use(renderer);

app.get("/", ...index);
app.get("/about", ...about);
app.get("/feed.xml", ...feed);
app.get("/page/:page", ...page);
app.get("/tags/:tag", ...tag);
app.get("/post/:year/:month/:slug", ...post);

// Registered as a route so that SSG emits 404.html
app.get("/404", notFound);
app.notFound((c) => {
  c.status(404);
  return notFound(c);
});

showRoutes(app);

export default app;
