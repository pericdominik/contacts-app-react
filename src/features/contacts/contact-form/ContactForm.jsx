
import { Button, Checkbox, Form, Input } from "antd";

const ContactForm = ( {initialValues, onSubmit, onCancel }) => {
    const [form] = Form.useForm();

    const hasMobile = Form.useWatch('hasMobile', form)
    const hasEmail = Form.useWatch('hasEmail', form)

    return (
        <div>
            <Form form={form} layout="vertical" initialValues={initialValues} onFinish={onSubmit}>
                <Form.Item name="firstName" label="Name" rules={[{ required: true, message:'Name is required'}]}>
                    <Input />
                </Form.Item>
                <Form.Item name="lastName" label="LastName" rules={[{ required: true, message:'LastName is required'}]}>
                    <Input />
                </Form.Item>
                <Form.Item name="address" label="Address" rules={[{ required: true, message:'Address is required' }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="oib" label="OIB" rules={[{ required: true, message: 'OIB is required' }]}>
                    <Input maxLength={11} />
                </Form.Item>
                

                <Form.Item name="hasMobile" valuePropName="checked">
                    <Checkbox>Mobile</Checkbox>
                </Form.Item>

                <Form.Item name="hasEmail" valuePropName="checked">
                    <Checkbox>Email</Checkbox>
                </Form.Item>

                {!hasMobile && !hasEmail && (
                    <p>Chose at least one!</p>
                )}

                {hasMobile && (
                    <Form.Item name="mobile" label="Mobile number" rules={[{ required: true, message: 'Mobile phone is required'}]}>
                        <Input />
                    </Form.Item>
                )}

                {hasEmail && (
                    <Form.Item name="email" label="email" rules={[{ required: true, message: 'Email is required'}]}>
                        <Input />
                    </Form.Item>
                )}

                <Button type= "primary" htmlType="submit">Save</Button>
                <Button onClick={onCancel} style={{marginLeft: 8}}>Cancel</Button>

            </Form>
        </div>
    )
}

export default ContactForm;