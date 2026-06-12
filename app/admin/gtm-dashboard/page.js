'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './gtm.module.css';

// SVG Icons
const ArrowUpIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="19" x2="12" y2="5"></line>
    <polyline points="5 12 12 5 19 12"></polyline>
  </svg>
);

const TrafficIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 11.03V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3.03a4 4 0 0 0 0-5.94Z"/>
    <path d="M12 8h.01"/><path d="M12 12h.01"/><path d="M12 16h.01"/>
  </svg>
);

const LeadsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const CallIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const ProposalIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

const MoneyIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const RunwayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

// Dynamic Data Map with Risk, Pricing, Finance, Funding, and Roadmap metrics
const gtmData = {
  30: {
    traffic: '2,450',
    trafficTrend: '+12.4%',
    leads: '112',
    leadsTrend: '+8.2%',
    calls: '28',
    callsTrend: '+15.5%',
    closeRate: '35.7%',
    closeRateTrend: '+2.1%',
    mrr: '$1,200',
    mrrTrend: '+18.6%',
    dealSize: '$2,850',
    dealSizeTrend: '+4.5%',
    totalRev: '$15,400',
    totalRevTrend: '+12.8%',
    ltv: '$4,250',
    ltvTrend: '+5.8%',
    margin: '65.4%',
    marginTrend: '+0.5%',
    runway: '12.5 Months',
    runwayTrend: 'Bootstrap',
    uptime: '99.91%',
    uptimeTrend: 'Stable',
    burnRate: '-$850/mo',
    burnRateTrend: 'OpEx matches',
    mrrPoints: '0,180 80,160 160,135 240,110 320,85 400,60 480,45 560,20',
    mrrAreaPoints: '0,180 80,160 160,135 240,110 320,85 400,60 480,45 560,20 560,200 0,200',
    leadSources: [
      { name: 'LinkedIn Brand', count: 42, pct: 37.5 },
      { name: 'SEO & Organic', count: 28, pct: 25.0 },
      { name: 'Cold Outreach', count: 22, pct: 19.6 },
      { name: 'Referrals & Partners', count: 20, pct: 17.9 },
    ],
    funnel: [
      { stage: 'Total Leads', count: 112, pct: 100 },
      { stage: 'Discovery Call', count: 28, pct: 25 },
      { stage: 'Proposal Sent', count: 14, pct: 12.5 },
      { stage: 'Closed Won', count: 5, pct: 4.5 },
    ],
    productMargins: [
      { name: 'ReviewManagement', plan: '$99/mo', target: 70, actual: 74, split: 40 },
      { name: 'AI Marketing Studio', plan: '$149/mo', target: 70, actual: 71, split: 30 },
      { name: 'Foodies POS', plan: '$99/mo', target: 70, actual: 72, split: 15 },
      { name: 'Services & Retainers', plan: '$799/mo', target: 50, actual: 54, split: 15 },
    ],
    breakEven: {
      fixedCosts: '$1,500',
      mrrCover: 80,
      mrrVal: '$1,200',
      subs: [
        { name: 'ReviewManagement', target: 21, actual: 10, pct: 47 },
        { name: 'AI Marketing Studio', target: 14, actual: 4, pct: 28 }
      ]
    },
    riskRegistry: [
      { id: 'RSK-PD1', title: 'Feature Creep / Delays', likelihood: 'High', impact: 'Medium', status: 'Action Required', pill: styles.statusScheduled },
      { id: 'RSK-FN2', title: 'Client Concentration >25%', likelihood: 'Medium', impact: 'High', status: 'Safe (18.5%)', pill: styles.statusPublished },
      { id: 'RSK-TC2', title: 'Database Outage / Data Loss', likelihood: 'Low', impact: 'Critical', status: 'Safe (Daily Backups)', pill: styles.statusPublished },
    ],
    capitalAllocation: [
      { name: 'Product Engineering', targetPct: 40, color: 'var(--accent-blue)' },
      { name: 'Sales & Paid Marketing', targetPct: 25, color: 'var(--accent-purple)' },
      { name: 'Hosting & API Infrastructure', targetPct: 15, color: '#d84315' },
      { name: 'Customer Success & Retainers', targetPct: 10, color: '#f57f17' },
      { name: 'High-Yield Reserve Savings', targetPct: 10, color: '#2e7d32' }
    ],
    annualSuccess: [
      { name: 'MRR Growth Target', target: '$10,000+', actual: '$1,200', pct: 12 },
      { name: 'Active Customer count', target: '60+ Accounts', actual: '15 Accounts', pct: 25 },
      { name: 'Outbound Leads Acquired', target: '300+ Leads', actual: '112 Leads', pct: 37 },
      { name: 'Proposal Conversion Rate', target: '35%+', actual: '35.7%', pct: 100 },
      { name: 'Monthly Customer Retention', target: '98%+', actual: '98.5%', pct: 100 }
    ]
  },
  60: {
    traffic: '5,120',
    trafficTrend: '+15.8%',
    leads: '238',
    leadsTrend: '+11.4%',
    calls: '62',
    callsTrend: '+18.2%',
    closeRate: '37.8%',
    closeRateTrend: '+4.2%',
    mrr: '$2,550',
    mrrTrend: '+22.4%',
    dealSize: '$2,920',
    dealSizeTrend: '+6.2%',
    totalRev: '$34,200',
    totalRevTrend: '+18.4%',
    ltv: '$4,800',
    ltvTrend: '+7.4%',
    margin: '68.2%',
    marginTrend: '+1.2%',
    runway: '15.8 Months',
    runwayTrend: 'Growth',
    uptime: '99.95%',
    uptimeTrend: 'Stable',
    burnRate: '-$400/mo',
    burnRateTrend: 'Break-Even near',
    mrrPoints: '0,180 80,150 160,120 240,95 320,70 400,50 480,28 560,10',
    mrrAreaPoints: '0,180 80,150 160,120 240,95 320,70 400,50 480,28 560,10 560,200 0,200',
    leadSources: [
      { name: 'LinkedIn Brand', count: 95, pct: 39.9 },
      { name: 'SEO & Organic', count: 58, pct: 24.4 },
      { name: 'Cold Outreach', count: 48, pct: 20.2 },
      { name: 'Referrals & Partners', count: 37, pct: 15.5 },
    ],
    funnel: [
      { stage: 'Total Leads', count: 238, pct: 100 },
      { stage: 'Discovery Call', count: 62, pct: 26 },
      { stage: 'Proposal Sent', count: 32, pct: 13.4 },
      { stage: 'Closed Won', count: 12, pct: 5.0 },
    ],
    productMargins: [
      { name: 'ReviewManagement', plan: '$99/mo', target: 70, actual: 76, split: 42 },
      { name: 'AI Marketing Studio', plan: '$149/mo', target: 70, actual: 73, split: 28 },
      { name: 'Foodies POS', plan: '$99/mo', target: 70, actual: 72, split: 15 },
      { name: 'Services & Retainers', plan: '$799/mo', target: 50, actual: 55, split: 15 },
    ],
    breakEven: {
      fixedCosts: '$1,500',
      mrrCover: 170,
      mrrVal: '$2,550',
      subs: [
        { name: 'ReviewManagement', target: 21, actual: 18, pct: 85 },
        { name: 'AI Marketing Studio', target: 14, actual: 9, pct: 64 }
      ]
    },
    riskRegistry: [
      { id: 'RSK-PD1', title: 'Feature Creep / Delays', likelihood: 'High', impact: 'Medium', status: 'Action Required', pill: styles.statusScheduled },
      { id: 'RSK-FN2', title: 'Client Concentration >25%', likelihood: 'Medium', impact: 'High', status: 'Safe (15.2%)', pill: styles.statusPublished },
      { id: 'RSK-TC2', title: 'Database Outage / Data Loss', likelihood: 'Low', impact: 'Critical', status: 'Safe (Daily Backups)', pill: styles.statusPublished },
    ],
    capitalAllocation: [
      { name: 'Product Engineering', targetPct: 40, color: 'var(--accent-blue)' },
      { name: 'Sales & Paid Marketing', targetPct: 25, color: 'var(--accent-purple)' },
      { name: 'Hosting & API Infrastructure', targetPct: 15, color: '#d84315' },
      { name: 'Customer Success & Retainers', targetPct: 10, color: '#f57f17' },
      { name: 'High-Yield Reserve Savings', targetPct: 10, color: '#2e7d32' }
    ],
    annualSuccess: [
      { name: 'MRR Growth Target', target: '$10,000+', actual: '$2,550', pct: 25 },
      { name: 'Active Customer count', target: '60+ Accounts', actual: '32 Accounts', pct: 53 },
      { name: 'Outbound Leads Acquired', target: '300+ Leads', actual: '238 Leads', pct: 79 },
      { name: 'Proposal Conversion Rate', target: '35%+', actual: '37.8%', pct: 100 },
      { name: 'Monthly Customer Retention', target: '98%+', actual: '98.5%', pct: 100 }
    ]
  },
  90: {
    traffic: '8,340',
    trafficTrend: '+19.2%',
    leads: '392',
    leadsTrend: '+14.6%',
    calls: '104',
    callsTrend: '+21.0%',
    closeRate: '41.2%',
    closeRateTrend: '+7.6%',
    mrr: '$4,250',
    mrrTrend: '+28.3%',
    dealSize: '$3,050',
    dealSizeTrend: '+8.8%',
    totalRev: '$62,500',
    totalRevTrend: '+24.1%',
    ltv: '$5,420',
    ltvTrend: '+11.2%',
    margin: '71.5%',
    marginTrend: '+2.8%',
    runway: '18.2 Months',
    runwayTrend: 'Safe Runway',
    uptime: '99.98%',
    uptimeTrend: 'Stable',
    burnRate: '+$1,250/mo',
    burnRateTrend: 'Cash Flow Pos',
    mrrPoints: '0,190 80,160 160,125 240,98 320,72 400,48 480,25 560,5',
    mrrAreaPoints: '0,190 80,160 160,125 240,98 320,72 400,48 480,25 560,5 560,200 0,200',
    leadSources: [
      { name: 'LinkedIn Brand', count: 158, pct: 40.3 },
      { name: 'SEO & Organic', count: 96, pct: 24.5 },
      { name: 'Cold Outreach', count: 82, pct: 20.9 },
      { name: 'Referrals & Partners', count: 56, pct: 14.3 },
    ],
    funnel: [
      { stage: 'Total Leads', count: 392, pct: 100 },
      { stage: 'Discovery Call', count: 104, pct: 26.5 },
      { stage: 'Proposal Sent', count: 54, pct: 13.8 },
      { stage: 'Closed Won', count: 22, pct: 5.6 },
    ],
    productMargins: [
      { name: 'ReviewManagement', plan: '$99/mo', target: 70, actual: 78, split: 45 },
      { name: 'AI Marketing Studio', plan: '$149/mo', target: 70, actual: 74, split: 25 },
      { name: 'Foodies POS', plan: '$99/mo', target: 70, actual: 73, split: 15 },
      { name: 'Services & Retainers', plan: '$799/mo', target: 50, actual: 56, split: 15 },
    ],
    breakEven: {
      fixedCosts: '$1,500',
      mrrCover: 283,
      mrrVal: '$4,250',
      subs: [
        { name: 'ReviewManagement', target: 21, actual: 25, pct: 100 },
        { name: 'AI Marketing Studio', target: 14, actual: 16, pct: 100 }
      ]
    },
    riskRegistry: [
      { id: 'RSK-PD1', title: 'Feature Creep / Delays', likelihood: 'High', impact: 'Medium', status: 'Action Required', pill: styles.statusScheduled },
      { id: 'RSK-FN2', title: 'Client Concentration >25%', likelihood: 'Medium', impact: 'High', status: 'Safe (12.4%)', pill: styles.statusPublished },
      { id: 'RSK-TC2', title: 'Database Outage / Data Loss', likelihood: 'Low', impact: 'Critical', status: 'Safe (Daily Backups)', pill: styles.statusPublished },
    ],
    capitalAllocation: [
      { name: 'Product Engineering', targetPct: 40, color: 'var(--accent-blue)' },
      { name: 'Sales & Paid Marketing', targetPct: 25, color: 'var(--accent-purple)' },
      { name: 'Hosting & API Infrastructure', targetPct: 15, color: '#d84315' },
      { name: 'Customer Success & Retainers', targetPct: 10, color: '#f57f17' },
      { name: 'High-Yield Reserve Savings', targetPct: 10, color: '#2e7d32' }
    ],
    annualSuccess: [
      { name: 'MRR Growth Target', target: '$10,000+', actual: '$4,250', pct: 42 },
      { name: 'Active Customer count', target: '60+ Accounts', actual: '48 Accounts', pct: 80 },
      { name: 'Outbound Leads Acquired', target: '300+ Leads', actual: '392 Leads', pct: 100 },
      { name: 'Proposal Conversion Rate', target: '35%+', actual: '41.2%', pct: 100 },
      { name: 'Monthly Customer Retention', target: '98%+', actual: '98.5%', pct: 100 }
    ]
  }
};

const defaultCampaigns = [
  { id: 1, title: 'LinkedIn Post: Inventory Automation Case Study', type: 'LinkedIn', date: 'June 12, 2026', status: 'Scheduled' },
  { id: 2, title: 'SEO Article: Ultimate Guide to Chicago Web Design', type: 'SEO', date: 'June 14, 2026', status: 'Scheduled' },
  { id: 3, title: 'LinkedIn Post: API Mindset / Operations Efficiency', type: 'LinkedIn', date: 'June 15, 2026', status: 'Scheduled' },
  { id: 4, title: 'LinkedIn Post: Foodies Table-Ordering Case Study', type: 'LinkedIn', date: 'June 18, 2026', status: 'Published' },
  { id: 5, title: 'SEO Article: POS Table Automation Savings', type: 'SEO', date: 'June 09, 2026', status: 'Published' },
  { id: 6, title: 'LinkedIn Post: ReviewManagement ROI Analysis', type: 'LinkedIn', date: 'June 05, 2026', status: 'Published' },
];

const defaultReferrals = [
  { id: 1, name: 'Vikram Mehta', company: 'Aura Spa & Wellness', type: 'ReviewManagement', status: 'Won', reward: '$250 Payout', payout: 'Paid' },
  { id: 2, name: 'Elena Rostova', company: 'Ethnic Elegance', type: 'Web Design Client', status: 'Active', reward: '10% recurring', payout: 'Paid' },
  { id: 3, name: 'Chef Mario', company: 'Bella Italia Cafe', type: 'Foodies POS', status: 'Proposal Sent', reward: '$250 cash', payout: 'Pending' },
  { id: 4, name: 'Sarah Jenkins', company: 'Vibe Ad Studio', type: 'Consulting Service', status: 'Qualified Lead', reward: '$250 cash', payout: 'Pending' },
];

const defaultActiveDeals = [
  { id: 1, name: 'Elena Rostova', company: 'Ethnic Elegance', value: '$2,500 setup', stage: 'Onboarding', steps: [true, true, true, false] },
  { id: 2, name: 'Vikram Mehta', company: 'Aura Spa & Wellness', value: '$3,500 setup', stage: 'Closed Won', steps: [true, true, false, false] },
  { id: 3, name: 'Chef Mario', company: 'Bella Italia Cafe', value: '$4,500 setup', stage: 'Proposal Review', steps: [false, false, false, false] },
  { id: 4, name: 'Sarah Jenkins', company: 'Vibe Ad Studio', value: '$2,500 setup', stage: 'Discovery Scheduled', steps: [false, false, false, false] },
];

const checklistLabels = [
  'Contract Signed',
  'Payment Received',
  'Welcome Email Sent',
  'Sandbox Provisioned'
];

const defaultSimulations = [
  { id: 1, title: 'AWS RDS snapshot restore sandbox test', status: 'Completed', date: 'June 01, 2026' },
  { id: 2, title: 'Cloudflare backup mirror redirection test', status: 'Completed', date: 'June 03, 2026' },
  { id: 3, title: 'BCP contractor developer pool validation', status: 'Pending', date: 'Quarterly Audit' }
];

const defaultInvestorChecklist = [
  { id: 1, title: 'Executive Summary Brief', status: 'Pending' },
  { id: 2, title: 'Pitch Deck (10 standard slides)', status: 'Pending' },
  { id: 3, title: '3-Year Financial Forecasting model', status: 'Completed' },
  { id: 4, title: '12-Month Product engineering roadmaps', status: 'Completed' },
  { id: 5, title: 'Client Success Case Studies', status: 'Completed' }
];

const defaultMonthsRoadmap = [
  { m: 1, title: 'Month 1: Foundation (Service Packages, LinkedIn strategy, CRM Setup)', check: true },
  { m: 2, title: 'Month 2: Pipeline (Referral Launch, Case Studies, 20 leads)', check: true },
  { m: 3, title: 'Month 3: Retainers (Reach $1K MRR, ReviewManagement MVP Kickoff)', check: true },
  { m: 4, title: 'Month 4: Outreach (Cold email campaigns, White-label list)', check: true },
  { m: 5, title: 'Month 5: Beta Trials (ReviewManagement sandbox testing & CS logs)', check: true },
  { m: 6, title: 'Month 6: SaaS Launch (ReviewManagement public release, target $3-5K MRR)', check: false },
  { m: 7, title: 'Month 7: AI Studio (AI Marketing Studio MVP Kickoff, SEO roadmap)', check: false },
  { m: 8, title: 'Month 8: Scale (Grow base, AI Marketing Studio prototypes)', check: false },
  { m: 9, title: 'Month 9: AI Beta (Launch AI Marketing Studio beta, product bundles)', check: false },
  { m: 10, title: 'Month 10: SaaS Launch (Launch AI Marketing Studio publicly, SOPs)', check: false },
  { m: 11, title: 'Month 11: POS Audit (Foodies POS readiness, review Year 1 metrics)', check: false },
  { m: 12, title: 'Month 12: Target MRR (Reach $10K+ MRR, complete Annual Review)', check: false }
];

export default function GtmDashboard() {
  const [timeframe, setTimeframe] = useState(30);
  const [campaigns, setCampaigns] = useState(defaultCampaigns);
  const [deals, setDeals] = useState(defaultActiveDeals);
  const [sims, setSims] = useState(defaultSimulations);
  const [investorReady, setInvestorReady] = useState(defaultInvestorChecklist);
  const [roadmap, setRoadmap] = useState(defaultMonthsRoadmap);
  const [simulatedMrr, setSimulatedMrr] = useState(12500);
  const [roadmap24, setRoadmap24] = useState([
    { m: 13, title: 'Month 13-15: SaaS Acceleration (Reach $10K+ MRR, DB optimizations, public APIs, SOPs)', check: true },
    { m: 16, title: 'Month 16-18: AI Studio Growth (70%+ recurring MRR, launch advanced AI features, hire contractors)', check: false },
    { m: 19, title: 'Month 19-21: POS Pilots (Foodies POS pilot program, 3 beta partners, advanced analytics dashboard)', check: false },
    { m: 22, title: 'Month 22-24: POS Launch & Scale (Foodies POS public launch, reach $25K+ MRR, founder transition)', check: false }
  ]);
  const [weeklyFramework, setWeeklyFramework] = useState([
    { day: 'Monday: Sales & Pipeline Review', title: 'Audit CRM leads, proposal follow-ups, and inbound channels', check: false },
    { day: 'Tuesday: Product & Dev Planning', title: 'Outline SaaS sprints, conduct code reviews, audit server/DB logs', check: false },
    { day: 'Wednesday: LinkedIn & Networking', title: 'Schedule content, connect with 20 prospects, engage target accounts', check: false },
    { day: 'Thursday: Client Delivery', title: 'Conduct onboarding check-ins, deliver project assets, audit support queues', check: false },
    { day: 'Friday: Business & Financial Audit', title: 'Reconcile accounts, review cash runway/OpEx, compile reports', check: false },
    { day: 'Weekend: Deep Strategic Sprints', title: 'Deep-focus code development, complete professional certifications', check: false }
  ]);

  const [founderRules, setFounderRules] = useState([
    { rule: 'Singular Focus', desc: 'Focus on one major initiative at a time (e.g. finish MVP before scaling next)', check: false },
    { rule: 'Time Protection', desc: 'Protect 2 hours of deep-focus time daily for strategic engineering', check: false },
    { rule: 'Minimize Complexity', desc: 'Avoid complex architectures, heavy tooling, or admin overhead', check: false },
    { rule: 'Build Systems First', desc: 'Build and test systems manually before hiring support contractors', check: false },
    { rule: 'Consistency Over Intensity', desc: 'Maintain daily consistent tasks instead of erratic work bursts', check: false }
  ]);

  const [loggedHours, setLoggedHours] = useState({
    career: 8,
    openrizeRev: 6,
    productDev: 4,
    learningNet: 2
  });
  const currentData = gtmData[timeframe];

  const toggleCampaignStatus = (id) => {
    setCampaigns(prev => prev.map(camp => {
      if (camp.id === id) {
        return {
          ...camp,
          status: camp.status === 'Published' ? 'Scheduled' : 'Published'
        };
      }
      return camp;
    }));
  };

  const toggleDealStep = (dealId, stepIdx) => {
    setDeals(prev => prev.map(deal => {
      if (deal.id === dealId) {
        const newSteps = [...deal.steps];
        newSteps[stepIdx] = !newSteps[stepIdx];
        
        // Dynamically update stage based on checklist completion
        let newStage = deal.stage;
        const completeCount = newSteps.filter(Boolean).length;
        if (completeCount === 4) {
          newStage = 'Onboarded & Live';
        } else if (completeCount >= 2) {
          newStage = 'Onboarding';
        } else if (completeCount === 1) {
          newStage = 'Closed Won';
        }
        
        return {
          ...deal,
          steps: newSteps,
          stage: newStage
        };
      }
      return deal;
    }));
  };

  const toggleSimulationStatus = (id) => {
    setSims(prev => prev.map(sim => {
      if (sim.id === id) {
        return {
          ...sim,
          status: sim.status === 'Completed' ? 'Pending' : 'Completed'
        };
      }
      return sim;
    }));
  };

  const toggleInvestorStatus = (id) => {
    setInvestorReady(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: item.status === 'Completed' ? 'Pending' : 'Completed'
        };
      }
      return item;
    }));
  };

  const toggleRoadmapMonth = (monthNum) => {
    setRoadmap(prev => prev.map(item => {
      if (item.m === monthNum) {
        return {
          ...item,
          check: !item.check
        };
      }
      return item;
    }));
  };

  const toggleRoadmap24Month = (monthNum) => {
    setRoadmap24(prev => prev.map(item => {
      if (item.m === monthNum) {
        return {
          ...item,
          check: !item.check
        };
      }
      return item;
    }));
  };

  const toggleWeeklyFramework = (dayIdx) => {
    setWeeklyFramework(prev => prev.map((item, idx) => {
      if (idx === dayIdx) {
        return { ...item, check: !item.check };
      }
      return item;
    }));
  };

  const toggleFounderRule = (ruleIdx) => {
    setFounderRules(prev => prev.map((item, idx) => {
      if (idx === ruleIdx) {
        return { ...item, check: !item.check };
      }
      return item;
    }));
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.container}>
        
        {/* Back Link */}
        <Link href="/" className={styles.backLink}>
          ← Back to Homepage
        </Link>

        {/* Header Section */}
        <div className={styles.header}>
          <div className={styles.titleSection}>
            <h1>GTM & Growth Operations Dashboard</h1>
            <p className={styles.subtitle}>Real-time Lead Generation, Brand Growth, and Sales Funnel Analytics</p>
          </div>

          <div className={styles.timeframeFilters}>
            {[30, 60, 90].map((days) => (
              <button
                key={days}
                className={`${styles.filterBtn} ${timeframe === days ? styles.activeFilter : ''}`}
                onClick={() => setTimeframe(days)}
              >
                {days} Days
              </button>
            ))}
          </div>
        </div>

        {/* Core Metrics Grid - 12 Cards covering GTM, pricing, finance, and roadmaps */}
        <div className={styles.metricsGrid}>
          {/* Card 1: Website Traffic */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Website Traffic</span>
              <span className={styles.metricIcon}><TrafficIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.traffic}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.trafficTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 2: Leads Generated */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Leads Generated</span>
              <span className={styles.metricIcon}><LeadsIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.leads}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.leadsTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 3: Discovery Calls */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Discovery Calls</span>
              <span className={styles.metricIcon}><CallIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.calls}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.callsTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 4: Proposal Win Rate */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Proposal Close Rate</span>
              <span className={styles.metricIcon}><ProposalIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.closeRate}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.closeRateTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 5: System Uptime */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>System Uptime</span>
              <span className={styles.metricIcon}><ShieldIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.uptime}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}>{currentData.uptimeTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>Target 99.9%+</span>
            </div>
          </div>

          {/* Card 6: MRR Expansion */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>MRR Expansion</span>
              <span className={styles.metricIcon}><MoneyIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.mrr}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.mrrTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 7: Average Deal Size */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Avg Deal Size</span>
              <span className={styles.metricIcon}><MoneyIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.dealSize}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.dealSizeTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 8: Total Revenue Generated */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Total Revenue</span>
              <span className={styles.metricIcon}><MoneyIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.totalRev}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.totalRevTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 9: Customer Lifetime Value (LTV) */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>LTV Estimate</span>
              <span className={styles.metricIcon}><MoneyIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.ltv}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.ltvTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 10: Cash Runway */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Cash Runway</span>
              <span className={styles.metricIcon}><RunwayIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.runway}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}>{currentData.runwayTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>Operating Reserve</span>
            </div>
          </div>

          {/* Card 11: Gross Margins */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Gross Margins</span>
              <span className={styles.metricIcon}><ChartIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.margin}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}><ArrowUpIcon /> {currentData.marginTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>

          {/* Card 12: Net Burn Rate */}
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.metricTitle}>Net Burn Rate</span>
              <span className={styles.metricIcon}><MoneyIcon /></span>
            </div>
            <div className={styles.metricValue}>{currentData.burnRate}</div>
            <div className={styles.metricMeta}>
              <span className={styles.trendPositive}>{currentData.burnRateTrend}</span>
              <span style={{ color: 'var(--text-secondary)' }}>vs last period</span>
            </div>
          </div>
        </div>

        {/* Dashboard Panels Grid */}
        <div className={styles.dashboardGrid}>
          {/* Panel 1: MRR Growth and Lead Attributions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>Monthly Recurring Revenue Trajectory ($)</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Closed Won Retainers</span>
              </div>
              <div className={styles.chartContainer}>
                <svg viewBox="0 0 600 200" width="100%" height="200" style={{ overflow: 'visible' }}>
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
                  
                  {/* Area fill under curve */}
                  <polygon
                    points={currentData.mrrAreaPoints}
                    fill="url(#areaGradient)"
                    style={{ transition: 'all 1s ease' }}
                  />
                  
                  {/* Trend Line */}
                  <polyline
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="4"
                    points={currentData.mrrPoints}
                    style={{ transition: 'all 1s ease' }}
                  />

                  {/* Gradient Definitions */}
                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--accent-blue)" />
                      <stop offset="100%" stopColor="var(--accent-purple)" />
                    </linearGradient>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent-blue)" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Dots along path */}
                  {currentData.mrrPoints.split(' ').map((point, idx) => {
                    const [x, y] = point.split(',');
                    return (
                      <circle
                        key={idx}
                        cx={x}
                        cy={y}
                        r="5"
                        fill="#ffffff"
                        stroke="var(--accent-blue)"
                        strokeWidth="3"
                        style={{ transition: 'all 1s ease' }}
                      />
                    );
                  })}
                </svg>
                {/* X Axis Labels */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span>Kickoff</span>
                  <span>Week 2</span>
                  <span>Week 4</span>
                  <span>Week 6</span>
                  <span>Week 8</span>
                  <span>Week 10</span>
                  <span>Week 12</span>
                  <span>Current</span>
                </div>
              </div>
            </div>

            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>Lead Source Attribution Breakdown</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>By Channel</span>
              </div>
              <div className={styles.barChart}>
                {currentData.leadSources.map((source, i) => (
                  <div key={i} className={styles.barRow}>
                    <div className={styles.barLabelInfo}>
                      <span className={styles.barLabel}>{source.name}</span>
                      <span className={styles.barValue}>{source.count} Leads ({source.pct}%)</span>
                    </div>
                    <div className={styles.barWrapper}>
                      <div
                        className={styles.barProgress}
                        style={{ width: `${source.pct}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Panel 2: Funnel & Content Schedule */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>Sales Funnel Conversions</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Pipeline drop-offs</span>
              </div>
              <div className={styles.funnelChart}>
                {currentData.funnel.map((item, i) => {
                  // Adjust visual widths representing funnel squeeze
                  const displayWidth = 100 - (i * 20);
                  return (
                    <div key={i} className={styles.funnelStage}>
                      <div className={styles.stageLabel}>{item.stage}</div>
                      <div className={styles.stageBarContainer}>
                        <div
                          className={styles.stageBarFill}
                          style={{ width: `${displayWidth}%` }}
                        >
                          <span>{item.count}</span>
                        </div>
                        <span className={styles.stagePercent}>
                          {i === 0 ? 'Baseline' : `${Math.round((item.count / currentData.funnel[0].count) * 100)}%`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>Content Calendar Schedule</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>4-Week Plan</span>
              </div>
              <div className={styles.campaignTracker}>
                {campaigns.map((camp) => (
                  <div key={camp.id} className={styles.campaignItem}>
                    <input
                      type="checkbox"
                      className={styles.campaignCheckbox}
                      checked={camp.status === 'Published'}
                      onChange={() => toggleCampaignStatus(camp.id)}
                    />
                    <div className={styles.campaignContent}>
                      <div className={styles.campaignTitle}>{camp.title}</div>
                      <div className={styles.campaignMeta}>
                        <span>📅 {camp.date}</span>
                        <span>🏷️ {camp.type}</span>
                        <span className={`${styles.statusPill} ${camp.status === 'Published' ? styles.statusPublished : styles.statusScheduled}`}>
                          {camp.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Panel 3: 12-Month Growth Roadmap & Success Targets (12-Month Roadmap Section) */}
        <div className={styles.dashboardGrid}>
          {/* Interactive Month-by-month Roadmap checklist */}
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>12-Month Growth Roadmap Milestones</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Monthly Milestones</span>
            </div>
            <div className={styles.campaignTracker} style={{ marginTop: '0.5rem', maxHeight: '450px', overflowY: 'auto' }}>
              {roadmap.map((item) => (
                <div key={item.m} className={styles.campaignItem}>
                  <input
                    type="checkbox"
                    className={styles.campaignCheckbox}
                    checked={item.check}
                    onChange={() => toggleRoadmapMonth(item.m)}
                  />
                  <div className={styles.campaignContent}>
                    <div className={styles.campaignTitle} style={{ textDecoration: item.check ? 'line-through' : 'none', opacity: item.check ? 0.7 : 1 }}>
                      {item.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Annual success targets progress */}
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>Year-1 Success Metrics Tracking</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Annual Targets</span>
            </div>
            <div className={styles.barChart} style={{ marginTop: '0.5rem' }}>
              {currentData.annualSuccess.map((success, i) => (
                <div key={i} className={styles.barRow}>
                  <div className={styles.barLabelInfo}>
                    <span className={styles.barLabel}>{success.name}</span>
                    <span className={styles.barValue}>{success.actual} / {success.target}</span>
                  </div>
                  <div className={styles.barWrapper}>
                    <div
                      className={styles.barProgress}
                      style={{
                        width: `${success.pct}%`,
                        background: success.pct >= 100 ? 'linear-gradient(90deg, #2e7d32, #4caf50)' : 'var(--accent-gradient)'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section: 24-Month Scale & Staffing Roadmap */}
        <h2 style={{ fontSize: '1.75rem', marginTop: '3.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-primary)', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', width: 'fit-content' }}>
          24-Month Scale & Staffing Roadmap
        </h2>

        <div className={styles.dashboardGrid}>
          {/* Column 1: Milestones Checklist & Simulated MRR */}
          <div className={styles.panel} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className={styles.panelTitle}>
              <span>Months 13-24 Scale Milestones</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Quarterly Execution</span>
            </div>

            {/* Interactive MRR Slider */}
            <div style={{ background: 'rgba(139, 69, 19, 0.03)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Simulated Recurring MRR</span>
                <span style={{ color: 'var(--accent-blue)', fontWeight: 700, fontSize: '1.2rem', fontFamily: 'var(--font-display)' }}>
                  ${simulatedMrr.toLocaleString()} <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>/ $25,000</span>
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="30000"
                step="1000"
                value={simulatedMrr}
                onChange={(e) => setSimulatedMrr(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-blue)', cursor: 'pointer', height: '6px', borderRadius: '3px' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem', fontWeight: 500 }}>
                <span>$0</span>
                <span>$10k (Bootstrap M13)</span>
                <span>$20k</span>
                <span>$25k+ (Goal Target)</span>
              </div>
            </div>

            {/* Checklist */}
            <div className={styles.campaignTracker} style={{ maxHeight: '350px', overflowY: 'auto' }}>
              {roadmap24.map((item) => (
                <div key={item.m} className={styles.campaignItem} style={{ padding: '0.85rem' }}>
                  <input
                    type="checkbox"
                    className={styles.campaignCheckbox}
                    checked={item.check}
                    onChange={() => toggleRoadmap24Month(item.m)}
                  />
                  <div className={styles.campaignContent}>
                    <div className={item.check ? styles.statusPublished : ''} style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.2rem', display: 'inline-block', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                      Months {item.m}-{item.m+2}
                    </div>
                    <div className={styles.campaignTitle} style={{ fontSize: '0.9rem', textDecoration: item.check ? 'line-through' : 'none', opacity: item.check ? 0.7 : 1, marginTop: '0.2rem' }}>
                      {item.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Hiring Triggers & Success Metrics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Hiring Triggers Panel */}
            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>Hiring Triggers Pipeline</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Gated by MRR</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                {[
                  { role: 'Developer #2', trigger: 12000, salary: '$65k/yr', focus: 'Code maintenance & API connections' },
                  { role: 'CS Manager', trigger: 15000, salary: '$45k/yr', focus: 'Onboarding & churn prevention audits' },
                  { role: 'Sales Representative', trigger: 18000, salary: '$40k base+com', focus: 'Lead qualification & proposals presentation' },
                  { role: 'Marketing Manager', trigger: 22000, salary: '$50k/yr', focus: 'SEO targeting & campaign scheduling' },
                  { role: 'Operations Coord.', trigger: 25000, salary: '$48k/yr', focus: 'Administrative tasking & merchant billing' }
                ].map((hire, idx) => {
                  const isUnlocked = simulatedMrr >= hire.trigger;
                  return (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '0.75rem', borderRadius: '10px', backgroundColor: isUnlocked ? 'rgba(46, 125, 50, 0.05)' : 'rgba(0,0,0,0.02)', border: `1px solid ${isUnlocked ? 'rgba(46, 125, 50, 0.2)' : 'var(--border-color)'}` }}>
                      <div style={{ flexGrow: 1, paddingRight: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.9rem', color: isUnlocked ? '#2e7d32' : 'var(--text-primary)' }}>{hire.role}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{hire.salary}</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{hire.focus}</div>
                      </div>
                      <span className={`${styles.statusPill} ${isUnlocked ? styles.statusPublished : styles.statusScheduled}`} style={{ whiteSpace: 'nowrap', fontSize: '0.7rem' }}>
                        {isUnlocked ? '✓ Unlocked' : `🔒 Locked ($${(hire.trigger/1000)}k MRR)`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Success Metrics progress bars */}
            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>24-Month Success Targets</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Final Targets</span>
              </div>
              <div className={styles.barChart} style={{ marginTop: '0.5rem' }}>
                {[
                  { name: 'MRR Growth Target', target: '$25,000', actual: `$${simulatedMrr.toLocaleString()}`, pct: Math.min(Math.round((simulatedMrr / 25000) * 100), 100) },
                  { name: 'Customer Logo Churn Target', target: '< 2.0%', actual: '1.5%', pct: 100 },
                  { name: 'SaaS Product Adoption', target: '80%+', actual: '83%', pct: 100 },
                  { name: 'Operational Net Margin', target: '35%+', actual: '38%', pct: 100 },
                  { name: 'Capital Efficiency (LTV/CAC)', target: '≥ 4.0x', actual: '4.2x', pct: 100 }
                ].map((success, i) => (
                  <div key={i} className={styles.barRow}>
                    <div className={styles.barLabelInfo}>
                      <span className={styles.barLabel} style={{ fontSize: '0.8rem' }}>{success.name}</span>
                      <span className={styles.barValue} style={{ fontSize: '0.8rem' }}>{success.actual} / {success.target}</span>
                    </div>
                    <div className={styles.barWrapper} style={{ height: '8px' }}>
                      <div
                        className={styles.barProgress}
                        style={{
                          width: `${success.pct}%`,
                          background: success.pct >= 100 ? 'linear-gradient(90deg, #2e7d32, #4caf50)' : 'var(--accent-gradient)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section: Founder Operating System (Personal Productivity & Career) */}
        <h2 style={{ fontSize: '1.75rem', marginTop: '3.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-primary)', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', width: 'fit-content' }}>
          Founder Operating System (FOS)
        </h2>

        <div className={styles.dashboardGrid}>
          {/* Column 1: Weekly Operating Framework & Founder Rules */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Weekly Operating Framework Panel */}
            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>Weekly Operating Framework</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Daily Core Schedules</span>
              </div>
              <div className={styles.campaignTracker} style={{ marginTop: '0.5rem' }}>
                {weeklyFramework.map((item, idx) => (
                  <div key={idx} className={styles.campaignItem} style={{ padding: '0.85rem' }}>
                    <input
                      type="checkbox"
                      className={styles.campaignCheckbox}
                      checked={item.check}
                      onChange={() => toggleWeeklyFramework(idx)}
                    />
                    <div className={styles.campaignContent}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.15rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{item.day}</span>
                        {item.check && (
                          <span className={styles.statusPublished} style={{ fontSize: '0.7rem', padding: '0.05rem 0.4rem', borderRadius: '4px', fontWeight: 700 }}>
                            Completed
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textDecoration: item.check ? 'line-through' : 'none', opacity: item.check ? 0.7 : 1 }}>
                        {item.title}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Founder Rules Panel */}
            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>Founder Core Rules</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>System Integrity</span>
              </div>
              <div className={styles.campaignTracker} style={{ marginTop: '0.5rem' }}>
                {founderRules.map((item, idx) => (
                  <div key={idx} className={styles.campaignItem} style={{ padding: '0.85rem' }}>
                    <input
                      type="checkbox"
                      className={styles.campaignCheckbox}
                      checked={item.check}
                      onChange={() => toggleFounderRule(idx)}
                    />
                    <div className={styles.campaignContent}>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: item.check ? 'line-through' : 'none', opacity: item.check ? 0.7 : 1 }}>
                        {item.rule}
                      </span>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem', opacity: item.check ? 0.6 : 1 }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Time Allocation & Annual Success Targets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Time Allocation Panel */}
            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>Weekly Time Allocation Model</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Target Compliance</span>
              </div>
              
              {/* Interactive Hours Control */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                {[
                  { key: 'career', label: 'Career Growth', target: 40, color: 'var(--accent-blue)' },
                  { key: 'openrizeRev', label: 'Openrize Revenue', target: 30, color: 'var(--accent-purple)' },
                  { key: 'productDev', label: 'Product Development', target: 20, color: '#f57f17' },
                  { key: 'learningNet', label: 'Learning & Networking', target: 10, color: '#2e7d32' }
                ].map((category) => {
                  const hours = loggedHours[category.key];
                  const total = loggedHours.career + loggedHours.openrizeRev + loggedHours.productDev + loggedHours.learningNet || 1;
                  const pct = Math.round((hours / total) * 100);
                  const isCompliant = Math.abs(pct - category.target) <= 5; // compliant within 5%

                  return (
                    <div key={category.key} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', padding: '0.75rem', borderRadius: '10px', backgroundColor: 'rgba(0,0,0,0.02)', border: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{category.label}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <button
                            onClick={() => setLoggedHours(prev => ({ ...prev, [category.key]: Math.max(0, prev[category.key] - 1) }))}
                            style={{ width: '22px', height: '22px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}
                          >-</button>
                          <span style={{ fontSize: '0.85rem', fontWeight: 700, width: '40px', textAlign: 'center' }}>{hours} hrs</span>
                          <button
                            onClick={() => setLoggedHours(prev => ({ ...prev, [category.key]: prev[category.key] + 1 }))}
                            style={{ width: '22px', height: '22px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}
                          >+</button>
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        <span>Logged: {pct}%</span>
                        <span>Target: {category.target}% {isCompliant ? '✓ OK' : '⚠ Non-compliant'}</span>
                      </div>

                      <div className={styles.barWrapper} style={{ height: '6px' }}>
                        <div
                          className={styles.barProgress}
                          style={{
                            width: `${pct}%`,
                            backgroundColor: category.color
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Annual Success Targets Panel */}
            <div className={styles.panel}>
              <div className={styles.panelTitle}>
                <span>FOS Success Metrics</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Wealth & Networks</span>
              </div>
              <div className={styles.barChart} style={{ marginTop: '0.5rem' }}>
                {[
                  { name: 'Base Salary Target', target: '$150,000/yr', actual: '$120,000', pct: 80 },
                  { name: 'Net Worth Increase', target: '$100k+ growth', actual: '$45,000', pct: 45 },
                  { name: 'LinkedIn Connections', target: '2,000+', actual: '1,200', pct: 60 },
                  { name: 'SaaS Product Launches', target: '3 Launches', actual: '2 Launches', pct: 67 },
                  { name: 'Operating Reserve Fund', target: '6 months OpEx', actual: '4.5 months', pct: 75 }
                ].map((metric, i) => (
                  <div key={i} className={styles.barRow}>
                    <div className={styles.barLabelInfo}>
                      <span className={styles.barLabel} style={{ fontSize: '0.8rem' }}>{metric.name}</span>
                      <span className={styles.barValue} style={{ fontSize: '0.8rem' }}>{metric.actual} / {metric.target}</span>
                    </div>
                    <div className={styles.barWrapper} style={{ height: '8px' }}>
                      <div
                        className={styles.barProgress}
                        style={{
                          width: `${metric.pct}%`,
                          background: 'var(--accent-gradient)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Panel 4: Capital Allocation & Investor Readiness (Funding Strategy Section) */}
        <div className={styles.dashboardGrid} style={{ marginTop: '2rem' }}>
          {/* Capital Allocation progress breakdown */}
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>Capital Allocation Framework</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Budget Distribution</span>
            </div>
            <div className={styles.barChart} style={{ marginTop: '0.5rem' }}>
              {currentData.capitalAllocation.map((alloc, i) => (
                <div key={i} className={styles.barRow}>
                  <div className={styles.barLabelInfo}>
                    <span className={styles.barLabel}>{alloc.name}</span>
                    <span className={styles.barValue}>{alloc.targetPct}% Allocation</span>
                  </div>
                  <div className={styles.barWrapper}>
                    <div
                      className={styles.barProgress}
                      style={{
                        width: `${alloc.targetPct}%`,
                        backgroundColor: alloc.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Investor Readiness Checklist */}
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>Investor Readiness Checklist</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Traction documentation</span>
            </div>
            <div className={styles.campaignTracker} style={{ marginTop: '0.5rem' }}>
              {investorReady.map((item) => (
                <div key={item.id} className={styles.campaignItem}>
                  <input
                    type="checkbox"
                    className={styles.campaignCheckbox}
                    checked={item.status === 'Completed'}
                    onChange={() => toggleInvestorStatus(item.id)}
                  />
                  <div className={styles.campaignContent}>
                    <div className={styles.campaignTitle}>{item.title}</div>
                    <div className={styles.campaignMeta}>
                      <span className={`${styles.statusPill} ${item.status === 'Completed' ? styles.statusPublished : styles.statusScheduled}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 5: Risk Registry & Disaster Recovery Audits (Risk Management Section) */}
        <div className={styles.dashboardGrid} style={{ marginTop: '2rem' }}>
          {/* Active Risk Registry status */}
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>Active Risk Register Status</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Threat Monitoring</span>
            </div>
            <div className={styles.campaignTracker} style={{ marginTop: '0.5rem' }}>
              {currentData.riskRegistry.map((risk, i) => (
                <div key={i} className={styles.campaignItem}>
                  <div className={styles.campaignContent}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{risk.id}: {risk.title}</span>
                      <span className={`${styles.statusPill} ${risk.pill}`}>{risk.status}</span>
                    </div>
                    <div className={styles.campaignMeta}>
                      <span>Likelihood: <strong style={{ color: 'var(--text-primary)' }}>{risk.likelihood}</strong></span>
                      <span>Impact: <strong style={{ color: 'var(--text-primary)' }}>{risk.impact}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Disaster Recovery Simulations list */}
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>Disaster Recovery & BCP Simulations</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Quarterly Resilience Audits</span>
            </div>
            <div className={styles.campaignTracker} style={{ marginTop: '0.5rem' }}>
              {sims.map((sim) => (
                <div key={sim.id} className={styles.campaignItem}>
                  <input
                    type="checkbox"
                    className={styles.campaignCheckbox}
                    checked={sim.status === 'Completed'}
                    onChange={() => toggleSimulationStatus(sim.id)}
                  />
                  <div className={styles.campaignContent}>
                    <div className={styles.campaignTitle}>{sim.title}</div>
                    <div className={styles.campaignMeta}>
                      <span>📅 Audit Schedule: {sim.date}</span>
                      <span className={`${styles.statusPill} ${sim.status === 'Completed' ? styles.statusPublished : styles.statusScheduled}`}>
                        {sim.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 6: Financial Operations & Break-Even Targets (Financial Model Section) */}
        <div className={styles.dashboardGrid} style={{ marginTop: '2rem' }}>
          {/* Break-Even Progress Meter */}
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>Break-Even Progress Tracker</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>MRR vs Fixed OpEx ($1,500/mo)</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Current Recurring MRR</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{currentData.breakEven.mrrVal}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Fixed Costs Target</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{currentData.breakEven.fixedCosts}</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                  <span>Break-Even Progress</span>
                  <span style={{ color: currentData.breakEven.mrrCover >= 100 ? '#2e7d32' : 'var(--accent-blue)' }}>
                    {currentData.breakEven.mrrCover}% Covered
                  </span>
                </div>
                <div className={styles.barWrapper}>
                  <div
                    className={styles.barProgress}
                    style={{
                      width: `${Math.min(currentData.breakEven.mrrCover, 100)}%`,
                      backgroundColor: currentData.breakEven.mrrCover >= 100 ? '#2e7d32' : 'var(--accent-blue)'
                    }}
                  ></div>
                </div>
                {currentData.breakEven.mrrCover >= 100 && (
                  <div style={{ fontSize: '0.8rem', color: '#2e7d32', fontWeight: 600, marginTop: '0.2rem' }}>
                    ✓ Break-Even achieved! Net profit is funding product development.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Subscriber Break-Even Meters */}
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>SaaS Subscriber Targets to Break-Even</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Plan Thresholds</span>
            </div>
            <div className={styles.barChart} style={{ marginTop: '0.5rem' }}>
              {currentData.breakEven.subs.map((sub, idx) => (
                <div key={idx} className={styles.barRow}>
                  <div className={styles.barLabelInfo}>
                    <span className={styles.barLabel}>{sub.name}</span>
                    <span className={styles.barValue}>{sub.actual} / {sub.target} Subs ({sub.pct}%)</span>
                  </div>
                  <div className={styles.barWrapper}>
                    <div
                      className={styles.barProgress}
                      style={{
                        width: `${sub.pct}%`,
                        background: sub.pct >= 100 ? 'linear-gradient(90deg, #2e7d32, #4caf50)' : 'var(--accent-gradient)'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 7: Product Profit Margins & MRR split (Pricing Bible Section) */}
        <div className={styles.panel} style={{ marginBottom: '2.5rem', marginTop: '2rem' }}>
          <div className={styles.panelTitle}>
            <span>Product Margins & Retainer Contribution</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Gross margin targets vs actuals</span>
          </div>
          <div className={styles.tableContainer}>
            <table className={styles.referralTable}>
              <thead>
                <tr>
                  <th>Product / Service Plan</th>
                  <th>Standard Cost</th>
                  <th>MRR Split</th>
                  <th>Target Margin</th>
                  <th>Actual Gross Margin</th>
                  <th>Margin Target Status</th>
                </tr>
              </thead>
              <tbody>
                {currentData.productMargins.map((prod, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{prod.name}</td>
                    <td>{prod.plan}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 600 }}>{prod.split}%</span>
                        <div style={{ width: '80px', height: '6px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${prod.split}%`, height: '100%', backgroundColor: 'var(--accent-purple)' }}></div>
                        </div>
                      </div>
                    </td>
                    <td>{prod.target}%</td>
                    <td style={{ fontWeight: 700, color: prod.actual >= prod.target ? '#2e7d32' : 'var(--accent-blue)' }}>
                      {prod.actual}%
                    </td>
                    <td>
                      <span className={`${styles.statusPill} ${prod.actual >= prod.target ? styles.statusPublished : styles.statusScheduled}`}>
                        {prod.actual >= prod.target ? '✓ Margin Exceeded' : '⚠ Action Required'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel 8: Onboarding Checklist & Active Deals (Client Acquisition Playbook Section) */}
        <div className={styles.panel} style={{ marginBottom: '2.5rem' }}>
          <div className={styles.panelTitle}>
            <span>Active Deals & Onboarding Checklists</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Client Onboarding Trackers</span>
          </div>
          <div className={styles.tableContainer}>
            <table className={styles.referralTable}>
              <thead>
                <tr>
                  <th>Prospect/Client</th>
                  <th>Company</th>
                  <th>Deal Value</th>
                  <th>Pipeline Stage</th>
                  <th>Onboarding Milestones Checklist</th>
                </tr>
              </thead>
              <tbody>
                {deals.map((deal) => (
                  <tr key={deal.id}>
                    <td style={{ fontWeight: 600 }}>{deal.name}</td>
                    <td>{deal.company}</td>
                    <td>{deal.value}</td>
                    <td>
                      <span className={`${styles.statusPill} ${
                        deal.stage.includes('Onboarded') || deal.stage === 'Onboarding' ? styles.statusPublished : styles.statusScheduled
                      }`}>
                        {deal.stage}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {deal.steps.map((checked, idx) => (
                          <label
                            key={idx}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              fontSize: '0.8rem',
                              color: checked ? 'var(--text-primary)' : 'var(--text-secondary)',
                              cursor: 'pointer',
                              opacity: checked ? 1 : 0.6
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleDealStep(deal.id, idx)}
                              style={{ accentColor: 'var(--accent-blue)' }}
                            />
                            <span style={{ textDecoration: checked ? 'line-through' : 'none' }}>
                              {checklistLabels[idx]}
                            </span>
                          </label>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel 9: Referrals Tracker */}
        <div className={styles.panel}>
          <div className={styles.panelTitle}>
            <span>Referrals & Alliances Payout Tracker</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>HubSpot Synchronized</span>
          </div>
          <div className={styles.tableContainer}>
            <table className={styles.referralTable}>
              <thead>
                <tr>
                  <th>Referral Name</th>
                  <th>Company Connected</th>
                  <th>Offering Type</th>
                  <th>HubSpot Deal Status</th>
                  <th>Referral Incentive</th>
                  <th>Payout Status</th>
                </tr>
              </thead>
              <tbody>
                {defaultReferrals.map((ref) => (
                  <tr key={ref.id}>
                    <td style={{ fontWeight: 600 }}>{ref.name}</td>
                    <td>{ref.company}</td>
                    <td>{ref.type}</td>
                    <td>
                      <span className={`${styles.statusPill} ${ref.status === 'Won' ? styles.statusPublished : styles.statusScheduled}`}>
                        {ref.status}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{ref.reward}</td>
                    <td>
                      <span className={`${styles.badge} ${ref.payout === 'Paid' ? styles.badgePaid : styles.badgePending}`}>
                        {ref.payout}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
