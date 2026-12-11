/*********************************************************************************
 * WEB422 – Assignment 3
 *
 * I declare that this assignment is my own work in accordance with Seneca's
 * Academic Integrity Policy:
 *
 * https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
 *
 * Name: Juan Diego Correa Noy Student ID: 115889248 Date: 10/11/2026
 *
 * Vercel App (Deployed) Link: https://web422-books-app-jet.vercel.app/login
 ********************************************************************************/
import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import { Form, Row, Col, Button } from "react-bootstrap";
import PageHeader from "@/components/PageHeader";

export default function Home(){

    const router = useRouter();
    
    const { register, handleSubmit, formState: { errors } } = useForm();
    
    const onSubmit = (data) => {
        router.push({
          pathname: "/books",
          query: Object.fromEntries(
            Object.entries(data).filter(([key, value]) => value !== ""),
          ),
        });
    };

    return (
      <div>
        <PageHeader
          text="Search for Books"
          subtext="Find your favorite books"
        />

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            <Col xs={12}>
              <Form.Group controlId="formAuthor" className="mb-3">
                <Form.Label>Author</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter author"
                  {...register("author", { required: "Author is required" })}
                  className={errors.author ? "is-invalid" : ""}
                />
                {errors.author && (
                  <div className="invalid-feedback">{errors.author.message}</div>
                )}

              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col lg={6}>
              <Form.Group controlId="formTitle" className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter title"
                  {...register("title")}
                />
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group controlId="formSubject" className="mb-3">
                <Form.Label>Subject (contains)</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter subject keyword"
                  {...register("subject")}
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-4">
            <Col lg={6}>
              <Form.Group controlId="formLanguage" className="mb-3">
                <Form.Label>Language Code</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter language code (e.g. eng)"
                  maxLength="3"
                  {...register("language")}
                />
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group controlId="formFirstPublishYear" className="mb-3">
                <Form.Label>First Published (Year)</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter published year"
                  {...register("firstpublishyear")}
                />
              </Form.Group>
            </Col>

          </Row>
          <Row className="mb-3">
            <Col xs={12}>
              <Button
                variant="primary"
                type="submit"
                className="w-100 py-3 fs-5"
              >
                Search
              </Button>
            </Col>
          </Row>
        </Form>
      </div>
    );
    
}