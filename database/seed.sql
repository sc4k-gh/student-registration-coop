-- Create the admin Auth account manually through Supabase Dashboard -> Authentication.
-- Assign {"role":"admin"} through app_metadata, then add a matching row to users
-- with the same Auth user ID. Do not create the Auth account through this seed.

INSERT INTO locations (id, name, address) VALUES
  ('10000000-0000-4000-8000-000000000001', 'Cedar Grove Learning Center', '125 Maple Lane'),
  ('10000000-0000-4000-8000-000000000002', 'Riverside Study Rooms', '48 Willow Street');

INSERT INTO programs (id, name, level, target_age, description, prerequisites) VALUES
  ('20000000-0000-4000-8000-000000000001', 'Foundations of Mathematics', 'beginner', '8-10', 'Build confidence with number sense and foundational problem-solving.', 'None'),
  ('20000000-0000-4000-8000-000000000002', 'Creative Writing Workshop', 'intermediate', '10-13', 'Develop clear, engaging stories through guided writing practice.', 'Basic paragraph writing'),
  ('20000000-0000-4000-8000-000000000003', 'Advanced Science Explorations', 'advanced', '13-16', 'Explore scientific reasoning through challenging concepts and projects.', 'Intermediate science coursework');

INSERT INTO teachers (id, name, email, phone_number) VALUES
  ('30000000-0000-4000-8000-000000000001', 'Jordan Lee', 'jordan.lee@example.test', NULL),
  ('30000000-0000-4000-8000-000000000002', 'Morgan Rivera', 'morgan.rivera@example.test', NULL);

INSERT INTO time_slots (id, program_id, teacher_id, location_id, mode, day_of_week, start_time, end_time, max_capacity) VALUES
  ('40000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', '30000000-0000-4000-8000-000000000001', NULL, 'online', 'mon', '16:00', '17:00', 5),
  ('40000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000001', '30000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', 'in-person', 'wed', '16:00', '17:00', 5),
  ('40000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000002', '30000000-0000-4000-8000-000000000002', NULL, 'online', 'tue', '17:00', '18:00', 5),
  ('40000000-0000-4000-8000-000000000004', '20000000-0000-4000-8000-000000000002', '30000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000002', 'in-person', 'thu', '17:00', '18:00', 5),
  ('40000000-0000-4000-8000-000000000005', '20000000-0000-4000-8000-000000000003', '30000000-0000-4000-8000-000000000001', NULL, 'online', 'fri', '18:00', '19:00', 5),
  ('40000000-0000-4000-8000-000000000006', '20000000-0000-4000-8000-000000000003', '30000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001', 'in-person', 'sat', '10:00', '11:00', 5);