-- First, you need to manually create the admin user in Supabase Auth with:
-- Email: vgsetechclub@gmail.com
-- Password: vgse@admin0112

-- Then, after the user is created, get their UID from the Supabase dashboard
-- and replace 'ADMIN_USER_ID_HERE' with the actual UID

-- Insert the admin user into the admin_users table
-- INSERT INTO admin_users (id, role)
-- VALUES ('ADMIN_USER_ID_HERE', 'admin');

-- Alternative approach: Create a function to add admin users
-- CREATE OR REPLACE FUNCTION add_admin_user(email TEXT)
-- RETURNS VOID AS $$
-- DECLARE
--   user_id UUID;
-- BEGIN
--   SELECT id INTO user_id FROM auth.users WHERE email = add_admin_user.email;
--   
--   IF user_id IS NOT NULL THEN
--     INSERT INTO admin_users (id, role) VALUES (user_id, 'admin') 
--     ON CONFLICT (id) DO UPDATE SET role = 'admin';
--   END IF;
-- END;
-- $$ LANGUAGE plpgsql;

-- Then call: SELECT add_admin_user('vgsetechclub@gmail.com');