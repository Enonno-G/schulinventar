-- Anpassung an die echte SAP-Liste (Export aus SAP vom 11.11.2026).
-- Wird beim nächsten Start automatisch ausgeführt (siehe src/datenbank.js).
--
-- Die SAP-Liste ist der Ausgangspunkt, an dem sich das Programm orientiert. In SAP ist der Raum kein Pflichtfeld:
-- Eine Anlage kann auch ohne Raum eingetragen sein. Damit alle Anlagen ins Programm kommen, darf auch bei uns ein
-- Gerät ohne Raum sein (raum_id leer).
ALTER TABLE geraete ALTER COLUMN raum_id DROP NOT NULL;

-- Ein Raumwechsel kann jetzt auch zu „kein Raum“ führen, z. B. wenn jemand im Formular den Raum entfernt
ALTER TABLE raumwechsel ALTER COLUMN nach_raumnummer DROP NOT NULL;
