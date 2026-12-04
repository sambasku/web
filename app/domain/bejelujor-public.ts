import { apiClient, AppError } from '@/infrastructure/api/api-client';

export type BejelujorPublicPerson = {
  id: string;
  name: string | null;
  given: string | null;
  surname: string | null;
  sex: string;
  is_living: number | null;
};

export type BejelujorPublicSnapshot = {
  title: string;
  include_living: boolean;
  rev_at_publish: number;
  persons: BejelujorPublicPerson[];
  families: Array<{
    id: string;
    partner1_id: string | null;
    partner2_id: string | null;
  }>;
  family_children: Array<{ family_id: string; person_id: string }>;
  events: Array<{ id: string; person_id: string | null; type: string }>;
};

/** Null = 404 / gagal. */
export async function fetchBejelujorPublic(
  slug: string,
  signal?: AbortSignal,
): Promise<BejelujorPublicSnapshot | null> {
  try {
    const res = await apiClient<BejelujorPublicSnapshot>(
      `/bejelujor/public/${encodeURIComponent(slug)}`,
      { signal },
    );
    return res.data;
  } catch (error) {
    if (error instanceof AppError && error.statusCode === 404) return null;
    throw error;
  }
}

export function personLabel(p: BejelujorPublicPerson): string {
  const structured = [p.given, p.surname].filter(Boolean).join(' ').trim();
  if (structured) return structured;
  if (p.name?.trim()) return p.name.trim();
  return 'Tanpa nama';
}
