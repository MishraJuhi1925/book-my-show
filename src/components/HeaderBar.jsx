import React from "react";
import { Layout, Button, Typography, Space } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";

const { Header } = Layout;
const { Title } = Typography;

const HeaderBar = () => {
  return (
    <Header
      style={{
        background: "#fff",
        padding: "0 24px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "fixed",
        width: "100%",
        top: 0,
        zIndex: 1000,
        height: "64px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        
        <Space>
         
          <Title   level={4} style={{ margin: 0, color: "#dc2626" }}>
            BookMyShow
          </Title>
        </Space>
        <Title
          level={3}
          style={{ margin: 0, color: "#333", textAlign: "center", flex: 1 }}
        >
         Ticket
        </Title>
        <div style={{ width: "100px" }}></div>
      </div>
    </Header>
  );
};

export default HeaderBar;
