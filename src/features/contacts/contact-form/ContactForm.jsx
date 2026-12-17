
import { Button, Checkbox, Form, Input, Card } from "antd";
import { useState } from "react";


const ContactForm = ( {initialValues, onSubmit, onCancel, title }) => {
    const [form] = Form.useForm();
    const[submitted, setSubmitted] = useState(false)

    const hasMobile = Form.useWatch('hasMobile', form)
    const hasEmail = Form.useWatch('hasEmail', form)

    const handleFinish = (values) => {
        if(!values.hasMobile && !values.hasEmail){
            setSubmitted(true);
            return;
        }
        onSubmit(values);
    }


    return (
        <Card title={title} style={{maxWidth: 800, margin: "40px auto"}}>
            <h1 style={{ textAlign: "center"}}>Contact Form</h1>
            <Form form={form} layout="vertical" initialValues={initialValues} onFinish={handleFinish}>
                <Form.Item name="firstName" label="Name" rules={[{ required: true, message:'Name is required', whitespace: true}]}>
                    <Input />
                </Form.Item>
                <Form.Item name="lastName" label="LastName" rules={[{ required: true, message:'LastName is required', whitespace: true}]}>
                    <Input />
                </Form.Item>
                <Form.Item name="address" label="Address" rules={[{ required: true, message:'Address is required', whitespace: true}]}>
                    <Input />
                </Form.Item>
                <Form.Item name="oib" label="OIB" rules={[
                        { required: true, message: 'OIB is required', whitespace: true},
                        { pattern: /^\d{11}$/, message: 'OIB must have 11 digits'}        
                ]}>
                    <Input maxLength={11} />
                </Form.Item>
                

                <Form.Item name="hasMobile" valuePropName="checked">
                    <Checkbox>Mobile</Checkbox>
                </Form.Item>

                <Form.Item name="hasEmail" valuePropName="checked">
                    <Checkbox>Email</Checkbox>
                </Form.Item>

                {submitted && !hasMobile && !hasEmail && (
                    <p>Chose at least one!</p>
                )}

                {hasMobile && (
                    <Form.Item name="mobile" label="Phone number" normalize= {(value) => value.replace(/\D/g, '')} rules={[
                        { required: true, message: 'Mobile phone is required', whitespace: true},
                        ]}>
                            <Input />
                    </Form.Item>
                )}

                {hasEmail && (
                    <Form.Item name="email" label="Email" rules={[
                        { required: true, message: 'Email is required', whitespace: true},
                        { type: 'email', message: 'Incorrect email'}    
                    ]}>
                            <Input />
                    </Form.Item>
                )}

                <Button type= "primary" htmlType="submit">Save</Button>
                <Button onClick={onCancel} style={{marginLeft: 8}}>Cancel</Button>

            </Form>
        </Card>
    )
}

export default ContactForm;