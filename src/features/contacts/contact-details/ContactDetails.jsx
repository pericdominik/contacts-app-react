import { Button, Descriptions, Space, Popconfirm, Card } from "antd";
import { useNavigate } from "react-router-dom";

const ContactDetails = ({ contact, onDelete }) => {
    const navigate = useNavigate()

    return(
        <Card title="Contact Details" style={{ maxWidth: 800, margin: "40px auto"}}> 
            <Descriptions column={1} bordered>
                <Descriptions.Item label="FirstName">{contact.firstName}</Descriptions.Item>
                <Descriptions.Item label="LastName">{contact.lastName}</Descriptions.Item>
                <Descriptions.Item label="Adress">{contact.address}</Descriptions.Item>
                <Descriptions.Item label="OIB">{contact.oib}</Descriptions.Item>
                {contact.hasMobile && (
                    <Descriptions.Item label="Mobile">{contact.mobile}</Descriptions.Item>
                )}
                {contact.hasEmail && (
                    <Descriptions.Item label="Email">{contact.email}</Descriptions.Item>
                )}
            </Descriptions>

            <Space style= {{ marginTop: 20, width:"100%", justifyContent:"center" }}>
                <Button type="primary" onClick={() => navigate(`/contacts/${contact.id}/edit`)}>Edit</Button>
                <Popconfirm title="Delete Contact" okText="Yes" cancelText="No" onConfirm={onDelete}>
                    <Button danger>Delete</Button>
                </Popconfirm>
                <Button onClick={() => navigate('/contacts')}>Back</Button>
            </Space>
        </Card>
    )
}

export default ContactDetails;