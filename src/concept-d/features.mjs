// Release switches for the Concept D home page. The website shows only what customers get in
// the released Kenvio platform. Turn a flag on (and redeploy) only once that release is live
// in Production, not just in the Northgate demo.
//   r14:       enquiries, opportunities, qualification, surveys, estimating, tenders,
//              negotiation, mobilisation and follow-ups (built for Release 14; not released yet)
//   dashboard: Control Room, Connected Timeline and the "safety reviews overdue" signal
//              (in the Northgate demo only; not accepted for Production yet)
export const FEATURES = {
  r14: false,
  dashboard: false,
};
