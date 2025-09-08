import React from "react";
import { Dropdown } from "react-bootstrap";

export default function DropdownMenu() {
    return (
        <Dropdown>
        <Dropdown.Toggle id="dropdown-basic">
            Nguyễn văn nam
        </Dropdown.Toggle>
        <Dropdown.Menu>
            <Dropdown.Item>Cài đặt</Dropdown.Item>
            <Dropdown.Item>Đổi mật khẩu</Dropdown.Item>
            <Dropdown.Item>Đăng xuất</Dropdown.Item>
        </Dropdown.Menu>
        </Dropdown>
    );
}