import Image from "next/image";
import type { Metadata } from "next";
import RegistrationForm from "./RegistrationForm";
import RegistrationCta from "./RegistrationCta";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: "Manifestando el 2027 que merezco | Cressara",
  description:
    "Clase gratuita en vivo para cerrar ciclos, visualizar una nueva realidad y comenzar 2027 con intención.",
};

const pillars = [
  ["Amor", "Abre espacio para vínculos que también te elijan."],
  ["Confianza", "Recuerda la fuerza que ya vive en ti."],
  ["Bienestar", "Vuelve a habitar tu vida con calma."],
  ["Abundancia", "Permítete reconocer nuevas posibilidades."],
];

export default function Manifestando2027Page() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image
          src="/landings/2027-que-merezco/hero-manifestando-2027.png"
          alt="Mujer sonriendo bajo la luz del amanecer"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroWash} />
        <div className={styles.sparkles} aria-hidden="true">
          <i /> <i /> <i /> <i />
        </div>

        <div className={styles.heroContent}>
          <header className={styles.brand}>
            <Image
              src="/logos/cressara_letras_rosas.png"
              alt="Cressara"
              width={150}
              height={61}
              priority
            />
            <span>TRANSFORMA · SANA · CRECE</span>
          </header>

          <p className={styles.eyebrow}>CLASE GRATUITA · EN LÍNEA · EN VIVO</p>
          <p className={styles.preTitle}>Este puede ser el año en que vuelvas a soñar en grande.</p>
          <h1>
            Manifestando el <em>2027</em> que merezco
          </h1>
          <p className={styles.lead}>
            Cierra ciclos, reconecta con tus deseos y comienza a construir la vida
            que sí quieres vivir.
          </p>

          <dl className={styles.eventInfo}>
            <div>
              <dt>CUÁNDO</dt>
              <dd>Lunes 14 de diciembre</dd>
            </div>
            <div>
              <dt>HORA</dt>
              <dd>11:00 AM · Hora CDMX</dd>
            </div>
          </dl>

          <RegistrationCta className={styles.primaryCta}>
            REGISTRARME GRATIS <span aria-hidden="true">→</span>
          </RegistrationCta>
          <p className={styles.ctaNote}>Acceso gratuito · Cupo limitado</p>
        </div>
      </section>

      <section className={styles.intention} aria-labelledby="intention-title">
        <p className={styles.sectionLabel}>UNA PAUSA PARA VOLVER A TI</p>
        <h2 id="intention-title">La vida que sueñas comienza con una intención.</h2>
        <p>
          No se trata de esperar a que algo cambie. Se trata de darte un momento
          para mirar hacia dentro, elegirte y ponerle dirección a lo que viene.
        </p>

        <div className={styles.pillars}>
          {pillars.map(([title, copy], index) => (
            <article key={title}>
              <span className={styles.pillarNumber}>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <RegistrationCta className={styles.secondaryCta}>
          REGISTRARME GRATIS <span aria-hidden="true">→</span>
        </RegistrationCta>
      </section>

      <section className={styles.journey} aria-labelledby="journey-title">
        <div>
          <p className={styles.sectionLabel}>EN ESTA CLASE VAS A</p>
          <h2 id="journey-title">Abrir un capítulo que se parezca más a ti.</h2>
        </div>
        <ol>
          <li>Soltar lo que ya no quieres cargar contigo.</li>
          <li>Visualizar con claridad la vida que deseas cultivar.</li>
          <li>Convertir tus deseos en una intención posible para 2027.</li>
        </ol>
        <RegistrationCta className={styles.lightCta}>
          Quiero reservar mi lugar <span aria-hidden="true">→</span>
        </RegistrationCta>
      </section>

      <section className={styles.registration} aria-labelledby="registration-title">
        <p className={styles.sectionLabel}>TU LUGAR TE ESTÁ ESPERANDO</p>
        <h2 id="registration-title">Manifestando el 2027 que merezco</h2>
        <p>Completa tus datos para recibir el acceso a la clase en vivo.</p>
        <div className={styles.formContainer} id="formulario-registro">
          <RegistrationForm />
        </div>
      </section>
    </main>
  );
}
