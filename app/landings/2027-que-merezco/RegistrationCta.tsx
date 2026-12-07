"use client";

type RegistrationCtaProps = {
  className: string;
  children: React.ReactNode;
};

export default function RegistrationCta({
  className,
  children,
}: RegistrationCtaProps) {
  const scrollToForm = () => {
    document.getElementById("formulario-registro")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <button type="button" className={className} onClick={scrollToForm}>
      {children}
    </button>
  );
}
