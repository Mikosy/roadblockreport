export type ArmedStatus = 'armed' | 'unarmed' | 'unknown';

export type Lga = { id: number; name: string };
export type StateLocation = { id: number; name: string; lgas: Lga[] };

export type CaseInfo = {
  case_number: string;
  status: string;
  priority: string;
  office: string;
};

export type ReportUpdate = { time: string; text: string };

export type Report = {
  reference: string;
  reporter_name: string;
  reporter_phone: string;
  armed_status: ArmedStatus;
  state_name: string;
  lga_name: string;
  road_name: string;
  landmark: string;
  reported_case_type: string;
  description: string;
  status: string;
  received_at: string;
  case_info: CaseInfo | null;
  updates: ReportUpdate[];
  // Optional follow-ups collected by the form (not displayed yet)
  weapon_type?: string;
  weapon_other_details?: string;
  roadblock_actor?: string;
  roadblock_actor_details?: string;
};