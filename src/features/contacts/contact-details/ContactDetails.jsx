import { Button, Descriptions, Space } from "antd";
import { useNavigate } from "react-router-dom";

const ContactDetails = ({ contact }) => {
    const navigate = useNavigate()

    return(
        <div>
            <h1 style={{textAlign: "center"}}>Contact Details</h1>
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

            <Space style= {{ marginTop: 20 }}>
                <Button type="primary" onClick={() => navigate(`/contacts/${contact.id}/edit`)}>Edit</Button>
                <Button type="primary">Delete</Button>
                <Button onClick={() => navigate('/contacts')}>Back</Button>
            </Space>
        </div>
    )
}

export default ContactDetails;