import { useAtom } from "jotai";
import { favouritesAtom } from "@/store";
import PageHeader from "@/components/PageHeader";
import { Row, Col } from "react-bootstrap";
import BookCard from "@/components/BookCard";

export default function Favourites() {
  const [favourites] = useAtom(favouritesAtom);

  if (!favourites) return null;

  return (
    <div>
      {favourites.length > 0 && (
        <>
          <PageHeader text="Favourites" subtext="Your Favourite Books" />

          <Row className="gy-4">
            {favourites.map((workId) => (
              <Col lg={3} md={6} key={workId}>
                <BookCard workId={workId} />
              </Col>
            ))}
          </Row>
        </>
      )}

      {favourites.length === 0 && (
        <PageHeader
          text="Nothing Here"
          subtext="Add a book to your favourites!"
        />
      )}
    </div>
  );
}