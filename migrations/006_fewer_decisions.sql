-- Giving an opinion on bills and on government plans is now one subcategory, "consultations".
-- Collecting signatures for a new law is a campaign, and contacting officials is not deciding.
update projects set subcategories = array_replace(subcategories, 'law-proposals', 'consultations')
where 'law-proposals' = any(subcategories) and not 'consultations' = any(subcategories) and slug <> 'mudamos';

update projects set subcategories = array_remove(array_remove(subcategories, 'law-proposals'), 'contact-officials');

update projects set second_category = null where slug in ('fala-br', 'fiscaliza-minas');
