-- Checking a claim about the elections is checking a piece of information, so both are now "news".
update projects set subcategories = array_replace(subcategories, 'election-claims', 'news')
where 'election-claims' = any(subcategories) and not 'news' = any(subcategories);
update projects set subcategories = array_remove(subcategories, 'election-claims');

-- "authenticity" is gone: Pegabot was the only project in it.
update projects set subcategories = array_replace(subcategories, 'authenticity', 'circulating');

-- Crowdfunding is a way of helping people.
update projects set category = 'care', subcategories = '{help}' where slug in ('vakinha', 'voaa');
