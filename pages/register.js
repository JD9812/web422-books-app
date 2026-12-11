import { useState } from "react";
import { useRouter } from "next/router";
import { Alert, Button, Form } from "react-bootstrap";
import PageHeader from "@/components/PageHeader";
import { registerUser } from "@/lib/authenticate";

export default function Register() {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [warning, setWarning] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setWarning("");
    setSubmitting(true);

    try {
      await registerUser(user, password, password2);
      await router.push("/login");
    } catch (error) {
      setWarning(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader text="Register" subtext="Create your Books account" />

      {warning && <Alert variant="danger">{warning}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="registerUsername" className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control
            value={user}
            onChange={(event) => setUser(event.target.value)}
            autoComplete="username"
            required
          />
        </Form.Group>

        <Form.Group controlId="registerPassword" className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            required
          />
        </Form.Group>

        <Form.Group controlId="registerPassword2" className="mb-3">
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            type="password"
            value={password2}
            onChange={(event) => setPassword2(event.target.value)}
            autoComplete="new-password"
            required
          />
        </Form.Group>

        <Button type="submit" disabled={submitting}>
          {submitting ? "Registering…" : "Register"}
        </Button>
      </Form>
    </>
  );
}
