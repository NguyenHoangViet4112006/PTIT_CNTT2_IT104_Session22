import React from "react";
import { Alert } from "react-bootstrap";

export default function AlertBox() {
    return (
        <div className="container mt-3">
        <Alert variant="success">Them tai khoan thanh cong</Alert>
        <Alert variant="danger">Them moi tai khoan that baj</Alert>
        <Alert variant="warning">Ten khong duoc de trong</Alert>
        </div>
    );
}