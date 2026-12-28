-- Region is for receiving information, care is for sending it or doing something. A project is in both only when it allows both.
-- "neighbourhood" is now part of "nearby", which moves from rights to region. "recycling" is gone.
update projects set subcategories = array_replace(subcategories, 'neighbourhood', 'nearby');

update projects set category = 'region', second_category = null, subcategories = '{nearby}' where slug in ('ecycle-postos', 'rota-da-reciclagem');
update projects set category = 'region', second_category = null, subcategories = '{getting-around}' where slug in ('ciclomapa', 'cittamobi');
update projects set category = 'care', second_category = null, subcategories = '{help}' where slug in ('local-patas', 'pataachada', 'para-quem-doar');
update projects set second_category = 'region', subcategories = '{help,nearby}' where slug = 'cataki';
update projects set second_category = 'region' where slug in ('qedu', 'mapas-sociais-do-df');
