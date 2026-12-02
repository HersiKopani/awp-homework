export function category(status) {
  if (status < 200) return "Informational";
  if (status < 300) return "Success";
  if (status < 400) return "Redirection";
  if (status < 500) return "Client error";
  return "Server error";
}

export function parseResponse(raw) {
  const split = raw.indexOf("\r\n\r\n");
  const head = raw.slice(0, split);
  let body = raw.slice(split + 4);

  const [statusLine, ...headerLines] = head.split("\r\n");
  const [version, code, ...rest] = statusLine.split(" ");

  const headers = {};
  for (const line of headerLines) {
    const i = line.indexOf(":"); // first colon only
    headers[line.slice(0, i).toLowerCase()] = line.slice(i + 1).trim();
  }

  if (headers["content-type"]?.includes("application/json")) {
    body = JSON.parse(body);
  }

  return {
    version,
    status: Number(code),
    statusText: rest.join(" "), // "Moved Permanently" has spaces
    headers,
    body,
  };
}
