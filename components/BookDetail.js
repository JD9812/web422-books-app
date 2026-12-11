import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { useAtom } from "jotai";
import { favouritesAtom } from "@/store";
import { useEffect, useState } from "react";
import { addToFavourites, removeFromFavourites } from "@/lib/userData";

export default function BookDetails({ book, workId, showFavouriteBtn = true }) {

  const [favourites, setFavourites] = useAtom(favouritesAtom);

  const [showAdded, setShowAdded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [warning, setWarning] = useState("");

  useEffect(() => {
    setShowAdded(favourites?.includes(workId) ?? false);
  }, [favourites, workId]);

  async function favouritesClicked() {
    setSaving(true);
    setWarning("");

    try {
      const updatedFavourites = showAdded
        ? await removeFromFavourites(workId)
        : await addToFavourites(workId);

      setFavourites(updatedFavourites);
    } catch {
      setWarning("Could not update your favourites. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Container>
        <Row>
          <Col lg={4}>
            <img
              onError={(event) => {
                event.target.onerror = null;
                event.target.src =
                  "https://placehold.co/400x600?text=Cover+Not+Available";
              }}
              className="img-fluid w-100"
              src={`https://covers.openlibrary.org/b/id/${book?.covers?.[0]}-L.jpg`}
              alt="Book Cover"
            />
            <br />
            <br />
          </Col>

          <Col lg={8}>
            <h3>{book.title}</h3>

            {book.description && (
              <p>
                {typeof book.description === "string"
                  ? book.description
                  : book.description.value}
              </p>
            )}
            <br />

            {book.subject_people && (
              <>
                <h5>Characters</h5>
                <p>{book.subject_people.join(", ")}</p>
              </>
            )}
            <br />

            {book.subject_places && book.subject_places.length > 0 && (
              <>
                <h5>Settings</h5>
                <p>{book.subject_places.join(", ")}</p>
              </>
            )}
            <br />

            {book.links && (
              <>
                <h5>More information</h5>
                <p>
                  {book.links.map((link) => (
                    <span key={link.url}>
                      <a href={link.url} target="_blank">
                        {link.title}
                      </a>
                      <br />
                    </span>
                  ))}
                </p>
              </>
            )}

            {showFavouriteBtn && (
              <Button
                variant={showAdded ? "primary" : "outline-primary"}
                onClick={favouritesClicked}
                disabled={!favourites || saving}
              >
                {showAdded ? "+ Favourite (added)" : "+ Favourite"}
              </Button>
            )}

            {warning && (
              <p className="text-danger mt-2" role="alert">
                {warning}
              </p>
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
}
