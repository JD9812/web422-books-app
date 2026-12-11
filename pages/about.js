import link from "next/link";
import card from "react-bootstrap";
import BookDetails from "@/components/BookDetail";
import PageHeader from "@/components/PageHeader";

export async function getStaticProps() {
  const res = await fetch("https://openlibrary.org/works/OL46881W.json");
  const data = await res.json();

  return { props: { book: data } };
}

export default function About({ book }) {
  return (
    <>
      <PageHeader text="About the developer" subtext={"Juan Diego Correa"} />
      <p>
        lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod,
        nunc ut aliquam tincidunt, nunc nisl aliquam nisl, eget aliquam nunc
        nisl eget nunc. Sed euismod, nunc ut aliquam tincidunt, nunc nisl
        aliquam nisl, eget aliquam nunc nisl eget nunc.
      </p>

      <BookDetails book={book} showFavouriteBtn={false} />
    </>
  );
}
