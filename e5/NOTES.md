# E5 – DevTools notes (Lecture 1)

Open the page, press F12, go to the **Network** tab, reload, click the request to `dummyjson.com`.

| Question | Your answer |
|---|---|
| Full request URL | `https://dummyjson.com/products?limit=10` |
| HTTP method | `GET` |
| Status code and text | `200 OK` (HTTP/2 omits the reason phrase on the wire) |
| `Content-Type` of the response | `application/json; charset=utf-8` |
| Size of the response | 15,505 bytes decoded, 4,022 bytes transferred |
| Time of the request (ms) | 250.3 ms with the browser cache disabled |
| Who answered faster, `localhost` (app.js) or `dummyjson.com`? Why? | `localhost` served `app.js` in 5.7 ms from the same machine. The DummyJSON request travelled to a remote server over HTTPS. |

In the **Console**, change `API_URL` in `app.js` to `https://dummyjson.com/nothing` and reload.
What does the page show? What status do you see in the Network tab?

> The page displays `Could not load products: HTTP 404` in red. The Network tab shows `404 Not Found` for `https://dummyjson.com/nothing`.
