import { Button, Card, Col, Row, Typography } from "antd";
import { Link, useNavigate } from "react-router-dom";

const { Title } = Typography;

const Contacts = ({ contacts }) => {
    const navigate = useNavigate();

    if(contacts.length === 0){
        return (
            <div>
                <p>No contacts to display!</p>
                <Link to="/contacts/new">Add new contact </Link>
            </div>
        )
    }

    return(
        <div style={{ maxWidth: 1100, margin: "0 auto"}}>
            <Row align="middle" style={{ marginBottom: 16}}>
                <Col span={6} />
                <Col span={12} style={{textAlign:"center"}}>
                    <Title level={2} style={{margin: 0}}> Contacts</Title>
                </Col>
                <Col span={6} style={{ textAlign:"right"}}>
                    <Button color="default" variant="solid" onClick={() => navigate("/contacts/new")} style={{marginTop: 16}}>New Contact</Button>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                {contacts.map((contact) => (
                    <Col span={12} key={contact.id}>
                        <Card
                            title={`${contact.firstName} ${contact.lastName}`}
                            hoverable
                            onClick={() => navigate(`/contacts/${contact.id}`)}
                            style={{height: "100%"}}
                        >
                            {contact.hasMobile && <p> Mobitel: {contact.mobile}</p>}
                            {contact.hasEmail && <p> Email: {contact.email}</p>}
                        </Card>
                    </Col>    
                ))}
            </Row>
        </div>
    )
}

export default Contacts;