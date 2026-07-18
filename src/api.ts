export type LeadPayload = {
  name: string
  email: string
  phone: string
}

export async function submitLead(payload: LeadPayload) {
  // Единая точка интеграции: замените содержимое на fetch к CRM/API.
  await new Promise((resolve) => window.setTimeout(resolve, 700))
  return { ok: true, lead: payload }
}
