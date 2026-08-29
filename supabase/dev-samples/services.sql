-- DEVELOPMENT SAMPLE DATA ONLY.
-- Manual, idempotent visual/CMS fixture; never applied by `supabase db reset`.
-- Replace or remove every `sample-*` record before real client content is entered.

insert into public.services (id, title, slug, summary, status, sort_order, is_featured, primary_image_path, primary_image_alt, client_commitment, quality_assurance, published_at)
values
  ('10000000-0000-4000-8000-000000000001', 'Audit & Assurance', 'sample-audit-assurance', 'Comprehensive audit and assurance services designed to strengthen financial transparency, compliance, and business confidence.', 'published', 10, true, 'services/10000000-0000-4000-8000-000000000001/primary/collcat-logo.png', 'Collcat brand mark used as a development-only Service image', 'We work with openness, professional care, and respect for each client’s context. Our teams communicate findings clearly, protect confidential information, and remain available throughout the engagement.', 'Every engagement follows documented review procedures, appropriate professional standards, and senior oversight before findings or recommendations are issued.', now()),
  ('10000000-0000-4000-8000-000000000002', 'Tax Advisory', 'sample-tax-advisory', 'Practical tax advice that helps organisations meet obligations, understand exposure, and make informed commercial decisions.', 'published', 20, true, null, null, null, 'Advice is reviewed for technical accuracy and supported by clear working papers, current-source checks, and appropriate specialist input.', now()),
  ('10000000-0000-4000-8000-000000000003', 'Business Advisory', 'sample-business-advisory', 'Structured advice for leaders improving performance, managing change, and planning the next stage of growth.', 'published', 30, true, null, null, 'We tailor the pace and depth of each engagement to the decisions the client needs to make, with clear ownership and practical handover.', null, now()),
  ('10000000-0000-4000-8000-000000000004', 'Risk & Compliance', 'sample-risk-compliance', 'Proportionate risk and compliance support that turns complex obligations into practical, manageable action.', 'published', 40, false, null, null, null, null, now()),
  ('10000000-0000-4000-8000-000000000005', 'Technology Consulting', 'sample-technology-consulting', 'Independent technology guidance for organisations modernising systems, strengthening controls, and delivering change.', 'draft', 50, false, null, null, 'We keep recommendations grounded in operational reality and make sure client teams understand the choices, dependencies, and trade-offs.', 'Architecture, security, delivery, and acceptance evidence are reviewed at the appropriate stages, with issues tracked to an agreed resolution.', null)
on conflict (id) do update set
  title = excluded.title, slug = excluded.slug, summary = excluded.summary,
  status = excluded.status, sort_order = excluded.sort_order, is_featured = excluded.is_featured,
  primary_image_path = excluded.primary_image_path, primary_image_alt = excluded.primary_image_alt,
  client_commitment = excluded.client_commitment, quality_assurance = excluded.quality_assurance,
  published_at = excluded.published_at;

delete from public.service_approach_items where service_id::text like '10000000-0000-4000-8000-00000000000%';
delete from public.service_offerings where service_id::text like '10000000-0000-4000-8000-00000000000%';

insert into public.service_approach_items (service_id, title, description, display_order) values
  ('10000000-0000-4000-8000-000000000001', 'Thorough Understanding', 'We begin by understanding the organisation, its operating environment, reporting responsibilities, and the decisions stakeholders rely on.', 0),
  ('10000000-0000-4000-8000-000000000001', 'Risk-Based Auditing', 'Our work focuses effort on the areas of greatest financial, operational, and regulatory significance.', 1),
  ('10000000-0000-4000-8000-000000000001', 'Advanced Technology', 'Secure analytical tools help us examine evidence efficiently while professional judgement remains central.', 2),
  ('10000000-0000-4000-8000-000000000001', 'Expert Team', 'Engagement teams combine relevant sector knowledge, technical capability, and senior review.', 3),
  ('10000000-0000-4000-8000-000000000002', 'Understand the Position', 'We establish the facts, relevant jurisdictions, timelines, and commercial objectives before advising.', 0),
  ('10000000-0000-4000-8000-000000000002', 'Evaluate the Options', 'Potential treatments are assessed for compliance, risk, practicality, and longer-term consequences.', 1),
  ('10000000-0000-4000-8000-000000000003', 'Discover', 'Focused conversations and evidence review create a shared picture of current performance and constraints.', 0),
  ('10000000-0000-4000-8000-000000000003', 'Prioritise', 'We distinguish urgent action from longer-term opportunity and agree a realistic sequence.', 1),
  ('10000000-0000-4000-8000-000000000003', 'Deliver', 'Recommendations are translated into clear actions, owners, measures, and decision points.', 2),
  ('10000000-0000-4000-8000-000000000004', 'Context Review', 'We map obligations and key risks against the organisation’s actual operating model.', 0),
  ('10000000-0000-4000-8000-000000000004', 'Control Assessment', 'Existing controls are tested for design, consistency, evidence, and accountability.', 1),
  ('10000000-0000-4000-8000-000000000004', 'Practical Remediation', 'Gaps are converted into proportionate actions with owners and achievable timelines.', 2),
  ('10000000-0000-4000-8000-000000000004', 'Ongoing Insight', 'Reporting and review cycles help leaders see changing exposure early.', 3),
  ('10000000-0000-4000-8000-000000000004', 'Continuous Improvement', 'Lessons from monitoring and incidents are used to strengthen future controls.', 4),
  ('10000000-0000-4000-8000-000000000005', 'Business-Led Discovery', 'Technology priorities are connected to user needs, operational realities, and measurable outcomes.', 0),
  ('10000000-0000-4000-8000-000000000005', 'Independent Assessment', 'Options are evaluated without tying recommendations to a particular vendor or platform.', 1),
  ('10000000-0000-4000-8000-000000000005', 'Controlled Delivery', 'Work is broken into clear stages with visible dependencies, risks, and acceptance criteria.', 2),
  ('10000000-0000-4000-8000-000000000005', 'Capability Transfer', 'Client teams receive the knowledge and documentation needed to operate confidently after handover.', 3);

insert into public.service_offerings (service_id, title, description, display_order) values
  ('10000000-0000-4000-8000-000000000001', 'Financial Statement Audits', 'Independent examination of financial statements and supporting evidence for reliable stakeholder reporting.', 0),
  ('10000000-0000-4000-8000-000000000001', 'Internal Audits', 'Risk-focused reviews of governance, processes, controls, and improvement opportunities.', 1),
  ('10000000-0000-4000-8000-000000000001', 'Regulatory Compliance Audits', 'Assessment of compliance obligations, evidence, and control effectiveness.', 2),
  ('10000000-0000-4000-8000-000000000001', 'Operational Audits', 'Practical evaluation of efficiency, consistency, accountability, and operational resilience.', 3),
  ('10000000-0000-4000-8000-000000000001', 'IT Audits', 'Review of technology governance, security, change, access, and information controls.', 4),
  ('10000000-0000-4000-8000-000000000002', 'Corporate Tax Compliance', 'Preparation and review support for accurate, timely corporate tax obligations.', 0),
  ('10000000-0000-4000-8000-000000000002', 'Tax Planning', 'Forward-looking advice aligned with commercial plans and applicable requirements.', 1),
  ('10000000-0000-4000-8000-000000000003', 'Performance Improvement', 'Analysis and action planning focused on stronger operational and financial outcomes.', 0),
  ('10000000-0000-4000-8000-000000000003', 'Operating Model Design', 'Clarification of roles, decision rights, processes, and enabling capabilities.', 1),
  ('10000000-0000-4000-8000-000000000003', 'Change Support', 'Structured planning and practical support for teams implementing agreed changes.', 2),
  ('10000000-0000-4000-8000-000000000003', 'Growth Planning', 'Evidence-led evaluation of growth choices, resource needs, and delivery priorities.', 3),
  ('10000000-0000-4000-8000-000000000004', 'Enterprise Risk Reviews', 'A clear view of material strategic, operational, financial, and compliance risks.', 0),
  ('10000000-0000-4000-8000-000000000004', 'Compliance Frameworks', 'Practical policies, responsibilities, controls, and evidence aligned to obligations.', 1),
  ('10000000-0000-4000-8000-000000000004', 'Control Testing', 'Targeted testing to assess whether controls operate consistently and can be evidenced.', 2),
  ('10000000-0000-4000-8000-000000000004', 'Remediation Support', 'Prioritised action plans and implementation guidance for identified gaps.', 3),
  ('10000000-0000-4000-8000-000000000004', 'Risk Reporting', 'Concise reporting that helps leadership monitor exposure, action, and accountability.', 4),
  ('10000000-0000-4000-8000-000000000004', 'Policy Reviews', 'Periodic review of policy coverage, clarity, ownership, and practical use.', 5),
  ('10000000-0000-4000-8000-000000000005', 'Technology Strategy', 'Priorities, principles, roadmaps, and investment choices aligned to business needs.', 0),
  ('10000000-0000-4000-8000-000000000005', 'Architecture Review', 'Independent assessment of solution fit, integration, resilience, and maintainability.', 1),
  ('10000000-0000-4000-8000-000000000005', 'Cybersecurity Advisory', 'Risk-led guidance on governance, controls, readiness, and improvement priorities.', 2);
