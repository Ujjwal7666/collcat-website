-- DEVELOPMENT SAMPLE DATA ONLY.
-- Manual, idempotent visual/CMS fixture; never applied by `supabase db reset`.
-- The scenarios and organisations are fictional. Replace or remove every `sample-*`
-- record before entering or publishing approved client content.

insert into public.case_studies (
  id, service_id, title, slug, summary, story, challenge, approach, outcome,
  client_name, client_context, project_year, status, sort_order, is_featured,
  primary_image_path, primary_image_alt, published_at
)
values
  (
    '20000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    'Strengthening Financial Reporting Confidence',
    'sample-financial-reporting-confidence',
    'A fictional audit-readiness example showing how clearer evidence and responsibilities can support a more confident reporting cycle.',
    'A growing organisation needed a more consistent way to prepare reporting evidence and coordinate review responsibilities across finance and operations.',
    'Important reconciliations, review evidence, and ownership expectations varied between teams, making the close process harder to oversee.',
    'The sample engagement mapped the reporting cycle, prioritised higher-risk balances, clarified evidence requirements, and introduced practical review checkpoints.',
    'The fictional organisation finished with a clearer close timetable, defined owners, and a repeatable evidence structure for future reporting periods.',
    null, 'Fictional growing organisation', 2026, 'published', 10, true,
    null, null, now()
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000003',
    'Designing a Clearer Operating Model',
    'sample-operating-model-clarity',
    'A fictional advisory example focused on decision rights, accountability, and practical coordination during organisational growth.',
    'Rapid growth had created overlapping responsibilities and inconsistent decision paths across several business functions.',
    'Leaders needed greater clarity without introducing a complex structure that would slow day-to-day work.',
    'The sample team documented critical decisions, mapped hand-offs, tested role options with stakeholders, and sequenced a manageable transition.',
    'The fictional result was a simpler responsibility model, clearer escalation routes, and an implementation plan owned by the leadership team.',
    null, 'Fictional multi-site business', 2025, 'published', 20, true,
    null, null, now()
  ),
  (
    '20000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000004',
    'Building a Practical Compliance Roadmap',
    'sample-compliance-roadmap',
    'A fictional risk engagement demonstrating how obligations can be translated into prioritised controls and accountable action.',
    'An organisation wanted a consolidated view of its key compliance responsibilities and the evidence available for each control.',
    'Requirements were understood in separate teams, but ownership, evidence, and remediation priorities were not consistently visible.',
    'The sample review connected obligations to processes, assessed control design, and organised gaps by risk, effort, owner, and target date.',
    'The fictional organisation received a proportionate roadmap and a reporting structure for tracking action without creating an unnecessary bureaucracy.',
    null, 'Fictional regulated organisation', 2026, 'published', 30, true,
    null, null, now()
  ),
  (
    '20000000-0000-4000-8000-000000000004',
    null,
    'Preparing an Investment Decision',
    'sample-investment-decision',
    'A fictional independent review showing how commercial, operational, and financial questions can be brought into one decision view.',
    'A leadership team was comparing investment options with different benefits, dependencies, and delivery risks.',
    'Available information used different assumptions and did not clearly separate confirmed evidence from estimates.',
    'The sample work normalised assumptions, documented uncertainties, compared scenarios, and presented clear decision criteria.',
    null,
    null, 'Fictional investment committee', 2025, 'published', 40, false,
    null, null, now()
  ),
  (
    '20000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000005',
    'Technology Modernisation Readiness',
    'sample-technology-modernisation-readiness',
    'A draft fictional Case Study retained to verify that unpublished records never appear on public routes.',
    'This draft record supports development validation only.',
    null, null, null,
    null, 'Development-only draft', 2026, 'draft', 50, true,
    null, null, null
  )
on conflict (id) do update set
  service_id = excluded.service_id,
  title = excluded.title,
  slug = excluded.slug,
  summary = excluded.summary,
  story = excluded.story,
  challenge = excluded.challenge,
  approach = excluded.approach,
  outcome = excluded.outcome,
  client_name = excluded.client_name,
  client_context = excluded.client_context,
  project_year = excluded.project_year,
  status = excluded.status,
  sort_order = excluded.sort_order,
  is_featured = excluded.is_featured,
  primary_image_path = excluded.primary_image_path,
  primary_image_alt = excluded.primary_image_alt,
  published_at = excluded.published_at;
