import {
  Html,
  Head,
  Body,
  Container,
  Heading,
  Text,
  Section,
  Hr,
  Preview,
  Link,
} from "@react-email/components";
import { inquiryTypeLabel } from "@/lib/contact/inquiry-labels";

/**
 * Internal notification for a new contact inquiry.
 *
 * Rendered as React rather than an HTML template literal: every value below is
 * attacker-controlled free text, and React escapes it on render. The previous version
 * interpolated these straight into an HTML string.
 */

export interface ContactNotificationEmailProps {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  inquiryType: string;
  message: string;
}

const labelStyle = {
  color: "#475569",
  fontSize: "11px",
  fontWeight: "bold" as const,
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0 0 2px",
};

const valueStyle = {
  color: "#000033",
  fontSize: "15px",
  margin: "0 0 16px",
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <Section>
      <Text style={labelStyle}>{label}</Text>
      <Text style={valueStyle}>{value}</Text>
    </Section>
  );
}

export function ContactNotificationEmail({
  name,
  email,
  phone,
  companyName,
  inquiryType,
  message,
}: ContactNotificationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>{`New inquiry from ${name} at ${companyName}`}</Preview>
      <Body style={{ backgroundColor: "#FFFFFF", fontFamily: "Arial, sans-serif" }}>
        <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "40px 20px" }}>
          <Text
            style={{
              color: "#003399",
              fontSize: "11px",
              fontWeight: "bold",
              letterSpacing: "3px",
              textTransform: "uppercase",
              margin: "0 0 8px",
            }}
          >
            MUHAMMED AJMAL CONSULTING
          </Text>
          <Heading style={{ color: "#000033", fontSize: "22px", margin: "0 0 4px" }}>
            New contact inquiry
          </Heading>
          <Text style={{ color: "#475569", fontSize: "14px", margin: "0 0 24px" }}>
            Submitted through the website contact form.
          </Text>
          <Hr style={{ borderColor: "#E2E8F0", margin: "0 0 24px" }} />

          <Section
            style={{
              backgroundColor: "#E6F0FF",
              borderRadius: "12px",
              padding: "14px 20px",
              margin: "0 0 24px",
            }}
          >
            <Text style={{ ...labelStyle, margin: "0 0 4px" }}>Reply to</Text>
            <Link
              href={`mailto:${email}`}
              style={{ color: "#003399", fontSize: "16px", fontWeight: "bold", textDecoration: "none" }}
            >
              {email}
            </Link>
          </Section>

          <Field label="Name" value={name} />
          <Field label="Email" value={email} />
          <Field label="Phone" value={phone} />
          <Field label="Company" value={companyName} />
          <Field label="Inquiry type" value={inquiryTypeLabel(inquiryType)} />

          <Section
            style={{
              backgroundColor: "#E6F0FF",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              padding: "20px",
              marginTop: "8px",
            }}
          >
            <Text style={labelStyle}>Message</Text>
            <Text
              style={{
                color: "#000033",
                fontSize: "14px",
                lineHeight: "1.7",
                margin: 0,
                whiteSpace: "pre-wrap",
              }}
            >
              {message}
            </Text>
          </Section>

          <Hr style={{ borderColor: "#E2E8F0", margin: "24px 0 16px" }} />
          <Text style={{ color: "#475569", fontSize: "11px", textAlign: "center" }}>
            Muhammed Ajmal Consulting · Dubai, United Arab Emirates · Business Consultant
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
