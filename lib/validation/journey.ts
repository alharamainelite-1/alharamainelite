import { z } from 'zod';

const optionalDate = z.string().trim().refine(v => !v || /^\\d{4}-\\d{2}-\\d{2}$/.test(v), 'Use a valid date.').optional().or(z.literal(''));

export const journeyRequestSchema = z.object({
  idempotencyKey: z.string().uuid(),
  fullName: z.string().trim().min(2).max(120),
  leadSource: z.enum(['PUBLIC', 'WOMENS_UMRAH']).default('PUBLIC'),
  whatsapp: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(160).optional().or(z.literal('')),
  country: z.string().trim().min(2).max(80),
  city: z.string().trim().max(80).optional().or(z.literal('')),
  packageSlug: z.enum(['signature', 'elite', 'ramadan-umrah']),
  guestCount: z.coerce.number().int().min(1).max(9),
  departureId: z.string().uuid().nullable().optional(),
  expectedTravelDate: optionalDate,
  expectedPeriodStart: optionalDate,
  expectedPeriodEnd: optionalDate,
  expectedPeriodLabel: z.string().trim().max(120).optional().or(z.literal('')),
  journeyPreference: z.enum(['SHARED', 'PRIVATE']).default('SHARED'),
  preferredContactMethod: z.enum(['WHATSAPP', 'EMAIL', 'PHONE']).default('WHATSAPP'),
  contactConsent: z.boolean().optional().default(false),
  preferredLanguage: z.enum(['en', 'so', 'ar']),
  additionalNotes: z.string().trim().max(2000).optional().or(z.literal('')),
  website: z.string().max(0).optional().or(z.literal('')),
}).superRefine((value, ctx) => {
  if (value.packageSlug === 'ramadan-umrah' && !value.contactConsent) {
    ctx.addIssue({ code: 'custom', path: ['contactConsent'], message: 'Consent is required.' });
  }

  const hasPublishedDeparture = !!value.departureId;
  const hasExactDate = !!value.expectedTravelDate;
  const hasRange = !!value.expectedPeriodStart && !!value.expectedPeriodEnd;

  if (!hasPublishedDeparture && !hasExactDate && !hasRange) {
    ctx.addIssue({
      code: 'custom',
      path: ['expectedTravelDate'],
      message: 'Choose a published departure, a specific date, or a complete approximate period.',
    });
  }

  if (value.expectedPeriodStart && value.expectedPeriodEnd && value.expectedPeriodEnd < value.expectedPeriodStart) {
    ctx.addIssue({
      code: 'custom',
      path: ['expectedPeriodEnd'],
      message: 'The end of the period must be on or after its start.',
    });
  }
});

export type JourneyRequestInput = z.infer<typeof journeyRequestSchema>;
