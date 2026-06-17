import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Form, Input, Button, Typography, Alert } from 'antd'
import axios from 'axios'
import { COMPANIES } from '../companies'

const { Title, Text } = Typography

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export default function CompanyForm() {
  const { slug } = useParams()
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  // Find company by slug from the local COMPANIES list
  const company = COMPANIES.find((c) => c.slug === slug)

  const onFinish = async ({ email }) => {
    setLoading(true)
    setStatus(null)
    try {
      const res = await axios.post(`${API_BASE}/api/visits/company`, {
        email,
        company_id: slug,
      })
      setStatus({
        type: 'success',
        message: `Thanks${res.data?.data?.attendeeName ? ', ' + res.data.data.attendeeName : ''}! Your visit to ${company.name} has been logged. Enjoy the booth!`,
      })
      form.resetFields()
    } catch (err) {
      const data = err.response?.data
      if (data?.notCheckedIn) {
        setStatus({
          type: 'warning',
          message: 'You haven\'t checked in at the career fair entrance yet. Please visit the registration desk and scan the Entry QR code first.',
        })
      } else {
        const msg = data?.message || 'We couldn\'t log your booth visit. Please try again or ask a volunteer for help.'
        setStatus({ type: 'error', message: msg })
      }
    } finally {
      setLoading(false)
    }
  }

  // If slug doesn't match any company in our list
  if (!company) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
        <div
          className="w-full max-w-md rounded-2xl p-10 text-center"
          style={{ background: '#111', border: '1px solid #1e1e1e' }}
        >
          <Text
            style={{
              fontFamily: "'DM Mono', monospace",
              color: '#ff5757',
              letterSpacing: '0.15em',
              fontSize: 11,
              textTransform: 'uppercase',
            }}
          >
            Exhibitor Not Found
          </Text>
          <Title
            level={3}
            style={{
              color: '#f0f0f0',
              fontFamily: "'Sora', sans-serif",
              fontWeight: 700,
              margin: '6px 0 12px 0',
              letterSpacing: '-0.02em',
            }}
          >
            Booth Not Registered
          </Title>
          <Text style={{ color: '#555', fontFamily: "'Sora', sans-serif", fontSize: 14 }}>
            This QR code doesn't match any exhibitor at the career fair. Please check with an organiser.
          </Text>
        </div>
      </div>
    )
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
              color: '#57c8ff',
              letterSpacing: '0.15em',
              fontSize: 11,
              textTransform: 'uppercase',
            }}
          >
            Career Fair — Booth Visit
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
            {company.name}
          </Title>
          <Text style={{ color: '#555', fontFamily: "'Sora', sans-serif", fontSize: 14 }}>
            Enter your email to log your visit to this booth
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
            name="email"
            label={
              <Text style={{ color: '#888', fontFamily: "'Sora', sans-serif", fontSize: 13 }}>
                Email Address
              </Text>
            }
            rules={[
              { required: true, message: 'Please enter the email you registered with' },
              { type: 'email', message: 'Please enter a valid email address' },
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

          <Form.Item style={{ marginTop: 28 }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              block
              style={{
                background: '#57c8ff',
                borderColor: '#57c8ff',
                color: '#0a0a0a',
                fontFamily: "'Sora', sans-serif",
                fontWeight: 700,
                borderRadius: 10,
                height: 48,
                fontSize: 15,
              }}
            >
              Log Booth Visit
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  )
}
