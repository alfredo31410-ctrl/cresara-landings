import { redirect } from "next/navigation";
import { getCampaignConfig } from "@/lib/campaigns";
import { readRegistrationSession } from "@/lib/landing-platform/campaign-session";
import LeadTracker from "@/app/components/landing-core/LeadTracker";
import styles from "../landing.module.css";

export default async function GraciasPage() {
  const config = getCampaignConfig("2027-que-merezco")!;
  if (!(await readRegistrationSession(config.slug))) {
    redirect(`/landings/${config.slug}?registro=requerido`);
  }

  return (
    <main className={styles.page}>
      <section className={styles.registration}>
        <p className={styles.sectionLabel}>REGISTRO CONFIRMADO</p>
        <h1>Tu 2027 empieza con esta intención.</h1>
        <p>
          Tu lugar está reservado para la clase gratuita. Muy pronto recibirás
          los detalles de acceso en el correo con el que te registraste.
        </p>
      </section>
      <LeadTracker
        campaignSlug={config.slug}
        contentName={config.displayName}
        activeCampaignFormId={config.activeCampaign.formId}
      />
    </main>
  );
}
