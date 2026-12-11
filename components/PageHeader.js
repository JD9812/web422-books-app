import Card from "react-bootstrap/Card";

export default function PageHeader({ text, subtext }) {
  return (
    <>
      <Card className="text-center">
        <Card.Body className="bg-light">
          <h1><strong>{text}</strong></h1>
          {subtext && <p>{subtext}</p>}
        </Card.Body>
      </Card>
      <br />
    </>
  );
}
