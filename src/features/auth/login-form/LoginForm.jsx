import { Button, Input, Alert, Form } from "antd";

const LoginForm = ( { onSubmit, error }) => {

    return (
        <div>
            <h2>Login</h2>
            <Form layout="vertical" onFinish={onSubmit}>
                <Form.Item name="username" label="Username" rules={[
                    {required: true, message: "Enter username", whitespace: true }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item name="password" label="Password" rules={[
                    {required: true, message: "Enter password", whitespace: true }]}
                >
                    <Input.Password />
                </Form.Item>

                {error && <Alert type="error" title={error} style={{marginBottom: 16}} />}

                <Button type="primary" htmlType="submit" block>
                    Login
                </Button>
            </Form>
        </div>
    )
}

export default LoginForm;