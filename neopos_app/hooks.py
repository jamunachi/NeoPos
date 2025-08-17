app_name = 'neopos_app'
app_title = 'NeoPoS App'
app_publisher = 'NeoPoS'
app_description = 'Recipes & Promotions bridge for NeoPoS (standalone)'
app_email = 'dev@neopos.local'
app_version = '0.2.0'

doc_events = {
  'Sales Invoice': {'on_submit': 'neopos_app.recipe_hooks.on_sales_invoice_submit'},
  'POS Invoice': {'on_submit': 'neopos_app.recipe_hooks.on_sales_invoice_submit'}
}
