import { Container, SectionHeading } from "@/components/ui/ui";
import { BookCover } from "@/components/brand/book-cover";
import { BookSuggestionForm } from "@/components/forms/simple-forms";
import { books, type BookStatus } from "@/config/books";
import type { Messages } from "@/content/en";

const statusStyle: Record<BookStatus, string> = {
  "currently-reading": "bg-terracotta text-paper",
  "coming-next": "bg-mustard text-ink",
  "previously-discussed": "bg-sage text-forest-deep",
  "community-suggestion": "border-2 border-forest text-forest",
};

export function Bookshelf({ copy, forms }: { copy: Messages["bookshelf"]; forms: Messages["forms"] }) {
  return (
    <section id="reading-list" aria-labelledby="books-title" className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading id="books-title" kicker={copy.kicker} title={copy.title} intro={copy.intro} />

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book, i) => {
            const text = copy.items[book.id];
            return (
              <li key={book.id} className="grid grid-cols-[7.5rem_1fr] items-start gap-5 sm:grid-cols-[8.5rem_1fr]">
                <div className={i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"}>
                  <BookCover book={book} />
                </div>
                <article>
                  <p className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${statusStyle[book.status]}`}>{copy.statuses[book.status]}</p>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-forest">
                    <bdi lang="en" dir="ltr">
                      {book.title}
                    </bdi>
                  </h3>
                  <p className="text-sm text-muted">
                    {copy.byline.split("{authors}")[0]}
                    <bdi lang="en" dir="ltr">
                      {book.authors.join(", ")}
                    </bdi>
                    {copy.byline.split("{authors}")[1]}
                  </p>
                  {text && (
                    <>
                      <p className="mt-2 text-[0.97rem] text-ink/85">{text.intro}</p>
                      <p className="mt-2 text-[0.93rem]">
                        <span className="font-hand text-xl text-terracotta">{copy.discussionTheme}: </span>
                        <span className="italic text-ink/85">{text.theme}</span>
                      </p>
                    </>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-sm text-muted">{copy.coverNote}</p>

        <div className="mt-16 grid gap-10 border-t-2 border-forest/20 pt-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">{copy.suggest.title}</h3>
            <p className="mt-3 text-ink/85">{copy.suggest.body}</p>
          </div>
          <div className="rounded-sm border-2 border-forest bg-cream p-5 sm:p-7">
            <BookSuggestionForm copy={copy.suggest} forms={forms} />
          </div>
        </div>
      </Container>
    </section>
  );
}
