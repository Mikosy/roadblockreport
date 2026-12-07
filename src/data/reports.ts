import type { Report } from '@/types/report';

// Seeded in-memory store matching Laravel intakes + cases schema
export const seedReports: Report[] = [
  {
    reference: "RB-20268841",
    reporter_name: "Emeka Nwankwo",
    reporter_phone: "02013303366",
    armed_status: "armed",
    state_name: "Lagos",
    lga_name: "Kosofe",
    road_name: "Lagos-Ibadan Expressway",
    landmark: "Ojota Bus Stop",
    reported_case_type: "Unauthorized Cash / Levy Collection",
    description: "Two men in vests with armed escorts blocking service lane and demanding ₦5,000 cash before letting trucks pass.",
    status: "converted",
    received_at: "04 Dec 2026, 08:15 AM",
    case_info: {
      case_number: "RBC-2026-000123",
      status: "in_progress",
      priority: "urgent",
      office: "JRB Lagos Zonal Enforcement Desk (Ikeja)"
    },
    updates: [
      { time: "04 Dec 2026, 08:15 AM", text: "Report received via web portal (reportroadblock.jrb.gov.ng)." },
      { time: "04 Dec 2026, 08:16 AM", text: "Auto-escalated to URGENT Case RBC-2026-000123 due to armed status." },
      { time: "04 Dec 2026, 08:29 AM", text: "Assigned to Lagos Zonal Rapid Response Team for field clearance." }
    ]
  }
];