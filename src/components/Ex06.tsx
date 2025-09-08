import React from "react";
import { Spinner } from "react-bootstrap";

export default function SpinnerBox() {
    return (
        <div className="container mt-4 text-center">
        <Spinner animation="border" role="status" className="m-2">
            <span className="visually-hidden">Loading...</span>
        </Spinner>
        </div>
    );
}