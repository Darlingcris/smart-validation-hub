# Data Validation & Automation Pipeline — Case Study

🇬🇧 **English** · 🇧🇷 [Português](README.pt.md)

Portfolio page presenting a data validation pipeline that reconciles worked hours between a project management tool and a data warehouse, cutting manual analysis time by **70%**.

**Live site:** https://smart-validation-hub.lovable.app

![Preview](public/preview.png)

## About the project

An operations team tracked worked hours in one system (ClickUp), while billing and reporting relied on another (BigQuery). Every week, an analyst cross-referenced both sources by hand — **20–25 hours per week**, error-prone, and often delaying payroll and client reporting.

I designed and built an automated pipeline that:

1. **Extracts** time-tracking data from the ClickUp API using Google Apps Script triggers.
2. **Queries** BigQuery to retrieve billing hours.
3. **Merges** both datasets in a structured Google Sheets workbook.
4. **Validates** the data, flagging discrepancies between the two systems.
5. **Alerts** each person with missing or incorrect entries through personalized Slack messages.

### Results

| Metric | Result |
| --- | --- |
| Manual analysis time | Reduced by 70% |
| Data accuracy | 99.2% |
| Team communication | Fully automated via Slack |

### Challenges and technical decisions

- Matching user IDs across different systems (ClickUp and Slack).
- Handling inconsistencies between API data and database records.
- Making the validation adapt to new users automatically, with no manual setup.
- Optimizing the data comparison to reduce processing time.

**Pipeline stack:** ClickUp API · BigQuery · Google Sheets · Google Apps Script · Slack API · Looker Studio

Pipeline code: [Darlingcris/data-validation-pipeline](https://github.com/Darlingcris/data-validation-pipeline)

## About this repository

This repository holds the **case study website**, not the pipeline itself. It was built with AI using [Lovable](https://lovable.dev) — I defined the content, structure and design direction, and the AI generated the code.

**Site stack:** React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Framer Motion · Vitest

### Run locally

```sh
npm install
npm run dev
```

## Contact

- [LinkedIn](https://www.linkedin.com/in/darling-cristiane-56130221a/)
- Resume: [English](https://docs.google.com/document/d/17QqZrBMWDxoaIKt3QiiU0IHxWewsk7h8RUvpcbWnw_E/edit?usp=drive_link) · [Português](https://docs.google.com/document/d/1woC4oa9txYHwRTRDCdIdU74ptypXix4ReeBiTEftGV8/edit?usp=drive_link) · [Italiano](https://docs.google.com/document/d/1zEX0jjnNwSrtlvIw1HLHi3cBfEpWC8ECTF2vFbE6UrQ/edit?usp=drive_link) · [Español](https://docs.google.com/document/d/13Nj8SQslm9_7KuvcW5uaf3l1oY-3MdLHhcRQbjveuyg/edit?usp=drive_link)
- darlingcristianes@gmail.com — open to Junior Data Analyst roles
