import { useState } from "react";
import { useRouter } from "next/router";
import { useAtom } from "jotai";
import { Alert, Button, Form } from "react-bootstrap";
import PageHeader from "@/components/PageHeader";
import { authenticateUser } from "@/lib/authenticate";
import { getFavourites } from "@/lib/userData";
import { favouritesAtom } from "@/store";

export default function Login() {
  const router = useRouter();
  const [, setFavouritesList] = useAtom(favouritesAtom);

  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [warning, setWarning] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function updateAtom() {
    setFavouritesList(await getFavourites());
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setWarning("");
    setSubmitting(true);

    try {
      await authenticateUser(user, password);
      await updateAtom();
      await router.push("/");
    } catch (error) {
      setWarning(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader text="Login" subtext="Sign in to your Books account" />

      {warning && <Alert variant="danger">{warning}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="loginUsername" className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control
            value={user}
            onChange={(event) => setUser(event.target.value)}
            autoComplete="username"
            required
          />
        </Form.Group>

        <Form.Group controlId="loginPassword" className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </Form.Group>

        <Button type="submit" disabled={submitting}>
          {submitting ? "Signing in…" : "Login"}
        </Button>
      </Form>
    </>
  );
}
