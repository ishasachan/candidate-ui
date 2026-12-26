// Same values, in the same order, as CandidateStatus.java, with the text shown on screen
const LABELS = {
  NEW: 'New',
  SCREENING: 'Under Review',
  INTERVIEWING: 'Interviewing',
  OFFERED: 'Offer Extended',
  HIRED: 'Hired!',
  REJECTED: 'Rejected',
}

export const STATUSES = Object.keys(LABELS)
export const label = (status) => LABELS[status]
