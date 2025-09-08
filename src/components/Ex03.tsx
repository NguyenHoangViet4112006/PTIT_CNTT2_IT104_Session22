import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function ProductCard() {
    const products = [
        {
        image: "https://cdn2.fptshop.com.vn/unsafe/360x0/filters:format(webp):quality(75)/macbook_air_13_m4_2025_xanh_1_16309323fd.jpg",
        title: "MacBook Air 2018",
        description:
            "The reason I am selling the machine is because it is too much power for what I need.",
        price: "30.000.000",
        },
        {
        image:
            "https://cdn2.fptshop.com.vn/unsafe/360x0/filters:format(webp):quality(75)/macbook_air_13_m4_2025_xanh_1_16309323fd.jpgx",
        title: "MacBook Pro 2019",
        description:
            "The reason I am selling the machine is because it is too much power for what I need.",
        price: "30.000.000",
        },
    ];

    return (
        <Container className="my-4">
        <Row className="g-4">
            {products.map((p, i) => (
            <Col md={6} lg={4} key={i}>
                <Card className="shadow-sm h-100">
                <Card.Img
                    variant="top"
                    src={p.image}
                    height="200"
                    style={{ objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                    <Card.Title>{p.title}</Card.Title>
                    <Card.Text className="flex-grow-1">{p.description}</Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                    <Button variant="primary">Xem chi tiết</Button>
                    <span className="fw-bold">{p.price} đ</span>
                    </div>
                </Card.Body>
                </Card>
            </Col>
            ))}
        </Row>
        </Container>
    );
}