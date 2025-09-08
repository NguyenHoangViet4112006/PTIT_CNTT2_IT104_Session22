import React from "react";
import { Form } from "react-bootstrap";

export default function Inputs() {
    return (
        <div className="d-flex flex-column gap-3">
        <Form.Control size="lg" type="text" placeholder="Input cỡ lớn" />
        <Form.Control type="text" placeholder="Input cỡ trung bình" />
        <Form.Control size="sm" type="text" placeholder="Input cỡ bé" />
        </div>
    );
}