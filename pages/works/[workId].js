import { useRouter } from "next/router";
import useSWR from "swr";
import BookDetail from "@/components/BookDetail";
import Error from "next/error";
import PageHeader from "@/components/PageHeader";

export default function Work() {
  const router = useRouter();
  const { workId } = router.query;

  const {
    data: book,
    error,
    isLoading,
  } = useSWR(`https://openlibrary.org/works/${workId}.json`);

  if (isLoading) {
    return null;
  }

  if (error || !book || !book.title) {
    return <Error statusCode={404} />;
  }

  return (
    <>
      <PageHeader text={book.title} />
      <BookDetail book={book} workId={workId} />
    </>
  );
}
