# FinWise

## AI-Powered Financial Safety & Fraud Detection Platform

FinWise is a financial safety platform designed to help users identify potentially fraudulent payment requests before they make a transaction.

The platform analyzes payment-related information such as messages, screenshots, QR codes, and payment requests, and aims to provide users with an understandable risk assessment instead of simply saying "safe" or "fraud".

> Think before you pay.

---

## Problem

Digital payment fraud is increasingly driven by social engineering, impersonation, fake payment requests, malicious links, and artificial urgency.

Many users realize that a transaction was fraudulent only after the money has already been transferred.

FinWise aims to introduce a preventive safety layer that helps users evaluate a suspicious payment before making the transaction.

---

## Proposed Solution

FinWise follows a four-stage security approach:

DETECT → EXPLAIN → SIMULATE → PROTECT

### Detect
Analyze payment messages, screenshots, QR codes, and other transaction-related information for suspicious patterns.

### Explain
Instead of providing only a risk score, explain the signals that contributed to the assessment.

### Simulate
Show users the potential consequences of proceeding with a suspicious transaction.

### Protect
Recommend appropriate actions such as verifying the recipient, holding the transaction, or avoiding the payment.

---

## Current Features

- FinWise landing page
- Transaction Analyzer interface
- Text/message analysis input
- Payment screenshot upload
- QR code image upload
- Risk assessment result interface
- Explainable risk-factor display
- Risk score visualization
- Transaction simulation workflow UI
- Responsive fintech/security-oriented design

---

## Application Flow

```text
                    FINWISE
                       |
                       v
              Transaction Analyzer
                       |
          +------------+------------+
          |            |            |
          v            v            v
       Message     Screenshot      QR Code
          |            |            |
          +------------+------------+
                       |
                       v
                 Risk Analysis
                       |
                       v
                  Risk Score
                       |
              +--------+--------+
              |                 |
              v                 v
          Low Risk          High Risk
              |                 |
              |                 v
              |          Explain the Risk
              |                 |
              |                 v
              |          Simulate Impact
              |                 |
              +--------+--------+
                       |
                       v
                Recommended Action
