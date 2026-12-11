import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useAtom } from "jotai";
import { favouritesAtom } from "@/store";
import { getToken, isAuthenticated } from "@/lib/authenticate";
import { getFavourites } from "@/lib/userData";

const PUBLIC_PATHS = ["/login", "/register", "/about"];

export default function RouteGuard({ children }) {
  const router = useRouter();
  const [, setFavouritesList] = useAtom(favouritesAtom);
  const [ready, setReady] = useState(false);

  const canAccess =
    PUBLIC_PATHS.includes(router.pathname) || (ready && isAuthenticated());

  useEffect(() => {
    let active = true;

    async function updateAtom() {
      if (!isAuthenticated()) {
        setReady(true);
        return;
      }

      const token = getToken();

      try {
        const favourites = await getFavourites();

        if (active && getToken() === token) {
          setFavouritesList(favourites);
        }
      } catch {
        if (active && getToken() === token) {
          setFavouritesList([]);
        }
      } finally {
        if (active) setReady(true);
      }
    }

    updateAtom();

    return () => {
      active = false;
    };
  }, [setFavouritesList]);

  useEffect(() => {
    if (ready && !canAccess) {
      router.replace("/login");
    }
  }, [ready, canAccess, router]);

  return canAccess ? children : null;
}
