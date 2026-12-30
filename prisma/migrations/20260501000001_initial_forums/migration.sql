INSERT INTO "meured_content"."MeuredCategory" ("id", "slug", "name", "updatedAt") VALUES
  ('6aa581a1-8bc5-4611-9fcd-ad1bdd50a720', 'bienestar', 'Bienestar profesional', CURRENT_TIMESTAMP),
  ('6aa581a1-8bc5-4611-9fcd-ad1bdd50a721', 'casos-clinicos', 'Casos clínicos', CURRENT_TIMESTAMP),
  ('6aa581a1-8bc5-4611-9fcd-ad1bdd50a722', 'farmacologia', 'Farmacología clínica', CURRENT_TIMESTAMP),
  ('6aa581a1-8bc5-4611-9fcd-ad1bdd50a723', 'tecnologia', 'IA y tecnología', CURRENT_TIMESTAMP),
  ('6aa581a1-8bc5-4611-9fcd-ad1bdd50a724', 'investigacion', 'Investigación y evidencia', CURRENT_TIMESTAMP),
  ('6aa581a1-8bc5-4611-9fcd-ad1bdd50a725', 'preguntas', 'Preguntas y aprendizaje', CURRENT_TIMESTAMP),
  ('6aa581a1-8bc5-4611-9fcd-ad1bdd50a726', 'sistema-salud', 'Sistema de salud', CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;
