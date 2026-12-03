# E5 – DevTools notes (Lecture 1)

Open the page, press F12, go to the **Network** tab, reload, click the request to `dummyjson.com`.

| Question | Your answer |
|---|---|
| Full request URL | `https://dummyjson.com/products?limit=10` |
| HTTP method | `GET` |
| Status code and text | `200 OK` |
| `Content-Type` of the response | `application/json; charset=utf-8` |
| Size of the response | ~15.5 kB (uncompressed; ~4 kB transferred compressed) |
| Time of the request (ms) | ~717 ms |
| Who answered faster, `localhost` (app.js) or `dummyjson.com`? Why? | `localhost` (`app.js`) answered much faster (a few ms) because it is served locally from the same machine over loopback with no DNS lookup, TLS handshake, or internet round-trip latency, unlike `dummyjson.com` which is a remote server over HTTPS. |

In the **Console**, change `API_URL` in `app.js` to `https://dummyjson.com/nothing` and reload.
What does the page show? What status do you see in the Network tab?

> The page shows `Could not load products: HTTP 404` in red (using the `.error` class) and an empty list. In the Network tab, the request to `https://dummyjson.com/nothing` returns status `404 Not Found` (`404`).
