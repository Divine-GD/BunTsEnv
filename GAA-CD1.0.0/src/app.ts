import { Hono } from "hono";
import { csrf } from 'hono/csrf'
import {profilesDomains}  from '@Gcontrollers/profiles.domain';

const app = new Hono();
const setup = async () => {
    const domains: string[] = await profilesDomains();
    app.use(csrf({
      origin: (origin) => domains.includes(origin),
      secFetchSite: ['same-origin', 'none'],
    }));

    app.get('/', (c) => c.text('Hello from Hono!'));
    app.notFound((c) => c.text('Custom 404 Message', 404));
    app.onError((err, c) => {
      console.error("❌", err);
      return c.text('Custom Error Message', 500);
    });
};

setup();
export default app;
