import { getToken } from "./authenticate";

async function requestFavourites(method, path) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    method,
    headers: {
      Authorization: `JWT ${getToken()}`,
    },
  });

  if (response.status !== 200) {
    return [];
  }

  return response.json();
}

export async function getFavourites() {
  return requestFavourites("GET", "/favourites");
}

export async function addToFavourites(id) {
  return requestFavourites("PUT", `/favourites/${encodeURIComponent(id)}`);
}

export async function removeFromFavourites(id) {
  return requestFavourites("DELETE", `/favourites/${encodeURIComponent(id)}`);
}
