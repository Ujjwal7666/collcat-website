-- Public read policies evaluate private.is_admin() for both anonymous and
-- authenticated callers. Anonymous callers need permission to invoke the
-- helper so published-row checks do not fail before returning public content.
-- The function returns false when auth.uid() is null and does not expose
-- administrator membership rows.

grant usage on schema private to anon;
grant execute on function private.is_admin() to anon;
