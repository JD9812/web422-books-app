
import PageHeader from "@/components/PageHeader";
import { useState } from "react";
import { useRouter } from "next/router";
import Table from "react-bootstrap/Table";
import useSWR from "swr";
import { Pagination } from "react-bootstrap";

export default function Books() {

  const [page, setPage] = useState(1);
  const router = useRouter();

  let qParts = [];
  
  Object.entries(router.query).forEach(([key, value]) => {
    qParts.push(`${key}:${value}`);
  });

 const queryString = qParts.join(" AND ");

  const { data, error } = useSWR(
    `https://openlibrary.org/search.json?q=${queryString}&page=${page}&limit=10&fields=key,title,first_publish_year`,
    { keepPreviousData: true },
  );

  function nextPage() {
    setPage(page + 1);
  }

  function prevPage() {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  return (
    <>
      <PageHeader text={`Search Results`} subtext={queryString} />

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>First Publish Year</th>
          </tr>
        </thead>

        <tbody>
          {data?.docs?.map((book, index) => (
            <tr
              key={index}
              onClick={() => {
                router.push(`${book.key}`);
              }}
            >
              <td>{book.title}</td>
              <td>{book.first_publish_year ?? "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination>
        <Pagination.Prev onClick={prevPage} disabled={page === 1} />
        <Pagination.Item>{page}</Pagination.Item>
        <Pagination.Next
          onClick={nextPage}
          disabled={data?.docs?.length < 10}
        />
      </Pagination>
    </>
  );
}
