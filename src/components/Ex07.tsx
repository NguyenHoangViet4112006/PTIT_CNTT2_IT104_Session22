import React, { useState } from "react";
import { Alert } from "react-bootstrap";

export default function AlertBox() {
    const [show, setShow] = useState(true);
    if (show) {
        return (
        <Alert>
            <Alert.Heading>Cảnh báo</Alert.Heading>
            <p>Lỗi kết nối máy chủ.</p>
        </Alert>
        );
    }
    return
        <></>;
}