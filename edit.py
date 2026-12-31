import re, pathlib
def sub(path, old, new):
    p = pathlib.Path(path)
    s = p.read_text(encoding="utf-8")
    assert old in s, (path, old)
    p.write_text(s.replace(old, new, 1), encoding="utf-8", newline="\n")

sub("src/app/profil.ts", 'prenom: "Prénom"', 'prenom: "Samsia"')
sub("src/app/profil.ts", 'nom: "",', 'nom: "Issifou",')

page = pathlib.Path("src/app/page.tsx")
s = page.read_text(encoding="utf-8")
head = s[: s.index("    <main")]
page.write_text(head + '''    <main className="scene">
      <p className="surtitre">Comptabilité &amp; Finance</p>

      <div className="affiche">
        {/* Le titre est derrière la photo : le fond transparent le laisse apparaître */}
        <h1>
          {profil.prenom} <span>{profil.nom}</span>
        </h1>
        {aUnePhoto && (
          <div className="portrait">
            <Image
              src="/portrait.png"
              alt={`Portrait de ${profil.prenom} ${profil.nom}`}
              fill
              preload
              sizes="(max-width: 700px) 100vw, 640px"
            />
          </div>
        )}
      </div>

      <div className="pied">
        <p className="accroche">{profil.accroche}</p>
        <p className="presentation">{profil.presentation}</p>
        <ul className="domaines">
          {profil.domaines.map((domaine) => (
            <li key={domaine}>{domaine}</li>
          ))}
        </ul>
        {profil.email && (
          <a className="contact" href={`mailto:${profil.email}`}>
            Me contacter
          </a>
        )}
      </div>
    </main>
  );
}
''', encoding="utf-8", newline="\n")

css = pathlib.Path("src/app/globals.css")
s = css.read_text(encoding="utf-8")
base = s[: s.index(".scene {")]
contact = s[s.index(".contact {") : s.index(".domaines {")]
css.write_text(base + '''.scene {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 6vw 48px;
  text-align: center;
}

.surtitre,
.domaines {
  font-size: 0.72rem;
  letter-spacing: 0.32em;
  text-transform: uppercase;
}

.surtitre {
  color: var(--or);
}

.affiche {
  position: relative;
  width: 100%;
  height: 68svh;
  min-height: 420px;
  border-bottom: 1px solid var(--or);
  animation: apparition 1.1s ease both;
}

h1 {
  position: absolute;
  inset: 4% 0 auto;
  font-family: var(--titre), serif;
  font-weight: 500;
  font-size: 23vw;
  line-height: 0.85;
  text-transform: uppercase;
}

h1 span {
  display: block;
  margin-top: 0.3em;
  font-size: 0.22em;
  font-weight: 400;
  letter-spacing: 0.6em;
  text-indent: 0.6em;
  color: var(--or);
}

.portrait {
  position: absolute;
  bottom: 0;
  left: 50%;
  translate: -50% 0;
  width: min(640px, 100%);
  height: 88%;
}

.portrait img {
  object-fit: contain;
  object-position: bottom;
}

.pied {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 32px;
}

.accroche {
  font-family: var(--titre), serif;
  font-style: italic;
  font-size: clamp(1.4rem, 2.2vw, 2rem);
  line-height: 1.3;
}

.presentation {
  margin-top: 16px;
  max-width: 56ch;
  line-height: 1.8;
  font-size: 0.95rem;
  opacity: 0.72;
}

''' + contact + '''.domaines {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 40px;
  list-style: none;
  margin-top: 32px;
}

@keyframes apparition {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
''', encoding="utf-8", newline="\n")
