import { redirect } from "next/navigation";
import { getCampaignConfig } from "@/lib/campaigns";
import { readRegistrationSession } from "@/lib/landing-platform/campaign-session";
import LeadTracker from "@/app/components/landing-core/LeadTracker";
import WhatsAppButton from "@/app/components/landing-core/WhatsAppButton";
import Image from "next/image";
import styles from "../landing.module.css";

export default async function GraciasPage() {
  const config = getCampaignConfig("2027-que-merezco")!;
  if (!(await readRegistrationSession(config.slug))) {
    redirect(`/landings/${config.slug}?registro=requerido`);
  }

  return (
    <main className={styles.page}>
      <section className={styles.thanksHero}>
        <Image
          src="/landings/2027-que-merezco/hero-manifestando-2027.png"
          alt="Mujer disfrutando la luz del amanecer"
          fill
          priority
          sizes="100vw"
          className={styles.thanksImage}
        />
        <div className={styles.thanksWash} />
        <div className={styles.thanksContent}>
          <header className={styles.thanksBrand}>
            <Image
              src="/logos/cressara_letras_rosas.png"
              alt="Cressara"
              width={150}
              height={61}
              priority
            />
          </header>
          <p className={styles.sectionLabel}>REGISTRO CONFIRMADO</p>
          <h1>Tu 2027 empieza con esta intención.</h1>
          <p className={styles.thanksLead}>
            Tu lugar está reservado para la clase gratuita. Solo falta un paso
            para recibir avisos y el acceso a la sesión en vivo.
          </p>

          <div className={styles.whatsappCard}>
            <p className={styles.whatsappStep}>ÚLTIMO PASO · 2 DE 2</p>
            <h2>Entra al grupo oficial de WhatsApp</h2>
            <p>
              Ahí te enviaremos el enlace de la clase y los recordatorios antes
              de comenzar.
            </p>
            <WhatsAppButton
              campaignSlug={config.slug}
              contentName={config.displayName}
              directGroupUrl={config.whatsapp?.url}
              className={styles.whatsappCta}
            />
            <small>Al abrir WhatsApp, toca “Unirme al grupo” para completar tu acceso.</small>
          </div>
        </div>
      </section>
      <LeadTracker
        campaignSlug={config.slug}
        contentName={config.displayName}
        activeCampaignFormId={config.activeCampaign.formId}
      />
    </main>
  );
}
