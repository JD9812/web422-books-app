import useSWR from "swr";
import Error from "next/error";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { useRouter } from "next/router";

export default function BookCard({ workId }) {
    const router = useRouter();

  const { data, error, isLoading } = useSWR(
    `https://openlibrary.org/works/${workId}.json`,
  );

  if (isLoading) {
    return null;
  }

  if (error || !data) {
    return <Error statusCode={404} />;
  }

  return (
    <Card>
      <Card.Img
        variant="top"
        src={`https://covers.openlibrary.org/b/id/${data?.covers?.[0]}-M.jpg`}
        alt="Book Cover"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src =
            "https://placehold.co/400x600?text=Cover+Not+Available";
        }}
        className="img-fluid w-100"
      />

      <Card.Body>
        <Card.Title>{data.title || "No Title"}</Card.Title>

        <Card.Text>{data.first_publish_date || "N/A"}</Card.Text>

        <Button
          variant="primary"
          onClick={() => router.push(`/works/${workId}`)}
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}