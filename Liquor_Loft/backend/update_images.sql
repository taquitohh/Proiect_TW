-- Script SQL pentru actualizare imagine_url în baza de date
-- Acest script setează calea către imagini pentru toate cele 115 produse
-- Imaginile trebuie să fie în format: 1.jpeg, 2.jpeg, 3.jpeg, ... 115.jpeg
-- și localizate în: public/products_images/

-- Actualizare imagine_url pentru toate produsele cu extensia .jpeg
UPDATE PRODUSE 
SET imagine_url = CONCAT('/products_images/', id_produs, '.jpeg')
WHERE id_produs BETWEEN 1 AND 115;

-- NOTĂ: Dacă preferi să folosești .jpg în loc de .jpeg, 
-- comentează linia de mai sus și decomentează linia de mai jos:

-- UPDATE PRODUSE 
-- SET imagine_url = CONCAT('/products_images/', id_produs, '.jpg')
-- WHERE id_produs BETWEEN 1 AND 115;

-- Verificare: Selectează toate produsele cu noile URL-uri
SELECT id_produs, nume_produs, imagine_url 
FROM PRODUSE 
ORDER BY id_produs;
