import Image from "next/image";
import { profil } from "./profil";

export default function Accueil() {
  return (
    <main className="scene">
      <div className="propos">
        <p className="surtitre">Comptabilité &amp; Finance</p>
        <h1>
          {profil.prenom} <em>{profil.nom}</em>
        </h1>
        <p className="accroche">{profil.accroche}</p>
        <p className="presentation">{profil.presentation}</p>
        <a
          className="contact"
          href={`https://wa.me/${profil.whatsapp}?text=${encodeURIComponent(`Bonjour ${profil.prenom}, `)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Me contacter sur WhatsApp
        </a>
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
        <div className="portrait">
          <Image
            src="/portrait-carre.png"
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
