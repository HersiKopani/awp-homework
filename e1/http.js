// E1 (Lecture 1): parse a raw HTTP response
// raw = "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\n\r\n{...}"

export function parseResponse(raw) {
  const separator = "\r\n\r\n";
  const boundary = raw.indexOf(separator);
  if (boundary === -1) throw new Error("Missing HTTP header separator");

  const [statusLine, ...headerLines] = raw.slice(0, boundary).split("\r\n");
  const [version, statusCode, ...reason] = statusLine.split(" ");
  const headers = Object.fromEntries(headerLines.map((line) => {
    const colon = line.indexOf(":");
    return [line.slice(0, colon).toLowerCase(), line.slice(colon + 1).trim()];
  }));

  const bodyText = raw.slice(boundary + separator.length);
  const contentType = headers["content-type"]?.toLowerCase();
  const body = contentType?.includes("application/json") ? JSON.parse(bodyText) : bodyText;

  return { version, status: Number(statusCode), statusText: reason.join(" "), headers, body };
}

export function category(status) {
  const categories = ["Informational", "Success", "Redirection", "Client error", "Server error"];
  return categories[Math.floor(status / 100) - 1] ?? "Unknown";
}
