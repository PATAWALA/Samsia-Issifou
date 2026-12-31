import type { MetadataRoute } from "next";
import { profil } from "./profil";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profil.prenom} ${profil.nom}`,
    short_name: profil.prenom,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f1ea",
    theme_color: "#121110",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
