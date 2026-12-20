import { Container, ButtonLink } from "@/components/ui/ui";
import { getMessages } from "@/i18n";

export default function NotFound() {
  const t = getMessages();
  return (
    <Container className="py-24 text-center">
      <h1 className="font-serif text-4xl font-semibold text-forest sm:text-5xl">{t.notFound.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.notFound.body}</p>
      <ButtonLink href="/" className="mt-8">
        {t.common.backToHome}
      </ButtonLink>
    </Container>
  );
}
