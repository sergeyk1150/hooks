export function request(path, method, data) {
  return fetch(path, {
    headers: {
      "content-type": "application/json",
    },
    mode: "cors",
    method: method || "GET",
    body: data ? JSON.stringify(data) : undefined,
  }).then((res) => res.json());
}
