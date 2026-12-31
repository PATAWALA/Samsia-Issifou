import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { profil } from "./profil";

export default function Accueil() {
  // La photo détourée se place dans public/portrait.png
  const aUnePhoto = existsSync(join(process.cwd(), "public", "portrait.png"));

  return (
    <main className="scene">
      <div className="propos">
        <p className="surtitre">Comptabilité &amp; Finance</p>
        <h1>
          {profil.prenom} <em>{profil.nom}</em>
        </h1>
        <p className="accroche">{profil.accroche}</p>
        <p className="presentation">{profil.presentation}</p>
        {profil.email && (
          <a className="contact" href={`mailto:${profil.email}`}>
            Me contacter
          </a>
        )}
        <ul className="domaines">
          {profil.domaines.map((domaine) => (
            <li key={domaine}>{domaine}</li>
          ))}
        </ul>
      </div>

      <div className="affiche">
        {/* Le prénom est derrière la photo : le fond transparent le laisse apparaître */}
        <p className="mot" aria-hidden="true">
          {profil.prenom}
        </p>
        <div className={aUnePhoto ? "portrait" : "portrait provisoire"}>
          <Image
            // Photo d'origine tant que portrait.png n'existe pas
            src={aUnePhoto ? "/portrait.png" : "/857775334_122099979135520249_5066954591254872054_n.jpg"}
            alt={`Portrait de ${profil.prenom} ${profil.nom}`}
            fill
            preload
            sizes="(max-width: 860px) 100vw, 560px"
          />
        </div>
      </div>
    </main>
  );
}
