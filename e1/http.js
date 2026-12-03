// E1 (Lecture 1): parse a raw HTTP response
// raw = "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\n\r\n{...}"

export function parseResponse(raw) {
  const sep = raw.indexOf("\r\n\r\n");
  const head = sep === -1 ? raw : raw.slice(0, sep);
  const rawBody = sep === -1 ? "" : raw.slice(sep + 4);

  const [statusLine, ...headerLines] = head.split("\r\n");
  const [version, statusCode, ...statusParts] = statusLine.split(" ");
  const status = Number(statusCode);
  const statusText = statusParts.join(" ");

  const headers = {};
  for (const line of headerLines) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const name = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    headers[name] = value;
  }

  const contentType = headers["content-type"] ?? "";
  const body =
    contentType.includes("application/json") && rawBody
      ? JSON.parse(rawBody)
      : rawBody;

  return { version, status, statusText, headers, body };
}

export function category(status) {
  if (status >= 100 && status < 200) return "Informational";
  if (status >= 200 && status < 300) return "Success";
  if (status >= 300 && status < 400) return "Redirection";
  if (status >= 400 && status < 500) return "Client error";
  if (status >= 500 && status < 600) return "Server error";
  return "Unknown";
}
