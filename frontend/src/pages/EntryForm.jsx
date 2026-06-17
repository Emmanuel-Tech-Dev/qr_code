import { useState } from 'react'
import { Form, Input, Button, Typography, Alert } from 'antd'
import axios from 'axios'

const { Title, Text } = Typography

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export default function EntryForm() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  const onFinish = async ({ email, phone, name }) => {
    setLoading(true)
    setStatus(null)
    try {
      await axios.post(`${API_BASE}/api/visits/checkin`, { email, phone, name })
      setStatus({ type: 'success', message: "Welcome to the Career Fair! You're all checked in. Head over to the booths to connect with companies." })
      form.resetFields()
    } catch (err) {
      const msg = err.response?.data?.message || "We couldn't complete your check-in. Please try again or ask a volunteer for help."
      setStatus({ type: 'error', message: msg })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      <div
        className="w-full max-w-md rounded-2xl p-10"
        style={{ background: '#111', border: '1px solid #1e1e1e' }}
      >
        <div className="mb-8">
          <Text
            style={{
              fontFamily: "'DM Mono', monospace",
              color: '#e8ff57',
              letterSpacing: '0.15em',
              fontSize: 11,
              textTransform: 'uppercase',
            }}
          >
            Career Fair — Registration
          </Text>
          <Title
            level={3}
            style={{
              color: '#f0f0f0',
              fontFamily: "'Sora', sans-serif",
              fontWeight: 700,
              margin: '6px 0 4px 0',
              letterSpacing: '-0.02em',
            }}
          >
            Welcome, Check In Here
          </Title>
          <Text style={{ color: '#555', fontFamily: "'Sora', sans-serif", fontSize: 14 }}>
            Fill in your details to register for the career fair
          </Text>
        </div>

        {status && (
          <Alert
            type={status.type}
            message={status.message}
            showIcon
            style={{ marginBottom: 24, borderRadius: 10 }}
          />
        )}

        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label={
              <Text style={{ color: '#888', fontFamily: "'Sora', sans-serif", fontSize: 13 }}>
                Full Name
              </Text>
            }
            rules={[
              // { required: true, message: 'Email is required' },
              //{ type: 'email', message: 'Enter a valid email' },
            ]}
          >
            <Input
              placeholder="John Doe"
              size="large"
              style={{
                background: '#0a0a0a',
                border: '1px solid #2a2a2a',
                color: '#f0f0f0',
                borderRadius: 10,
                fontFamily: "'DM Mono', monospace",
              }}
            />
          </Form.Item>
          <Form.Item
            name="email"
            label={
              <Text style={{ color: '#888', fontFamily: "'Sora', sans-serif", fontSize: 13 }}>
                Email Address
              </Text>
            }
            rules={[
              { required: true, message: 'Email is required' },
              { type: 'email', message: 'Enter a valid email' },
            ]}
          >
            <Input
              placeholder="you@example.com"
              size="large"
              style={{
                background: '#0a0a0a',
                border: '1px solid #2a2a2a',
                color: '#f0f0f0',
                borderRadius: 10,
                fontFamily: "'DM Mono', monospace",
              }}
            />
          </Form.Item>

          <Form.Item
            name="phone"
            label={
              <Text style={{ color: '#888', fontFamily: "'Sora', sans-serif", fontSize: 13 }}>
                Phone Number
              </Text>
            }
            rules={[
              { required: true, message: 'Phone number is required' },
              // { type: 'email', message: 'Enter a valid email' },
              // { min: 10, message: "Phone number should be 10 digits" },
              // { max: 10, message: "Phone number should be 10 digits" }
            ]}
          >
            <Input
              placeholder="0554xxxxxxxx"
              size="large"
              style={{
                background: '#0a0a0a',
                border: '1px solid #2a2a2a',
                color: '#f0f0f0',
                borderRadius: 10,
                fontFamily: "'DM Mono', monospace",
              }}
            />
          </Form.Item>

          <Form.Item style={{ marginTop: 28 }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              block
              style={{
                background: '#e8ff57',
                borderColor: '#e8ff57',
                color: '#0a0a0a',
                fontFamily: "'Sora', sans-serif",
                fontWeight: 700,
                borderRadius: 10,
                height: 48,
                fontSize: 15,
              }}
            >
              Check In
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  )
}
