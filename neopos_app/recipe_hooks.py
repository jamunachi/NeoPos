import frappe

def on_sales_invoice_submit(doc, method=None):
    for d in doc.items:
        recipes = frappe.get_all('NeoPoS Recipe', filters={'item_code': d.item_code, 'enabled': 1}, fields=['name','mode'])
        for r in recipes:
            if r.get('mode') == 'Instant':
                _material_issue(d, r['name'], doc)
            elif r.get('mode') == 'Manufacturing':
                _work_order(d, r['name'], doc)

def _material_issue(item_row, recipe_name, parent_doc):
    comps = frappe.get_all('NeoPoS Recipe Component', filters={'parent': recipe_name}, fields=['component_item','qty','uom','waste_pct'])
    if not comps: return
    se = frappe.new_doc('Stock Entry')
    se.stock_entry_type = 'Material Issue'
    for c in comps:
        qty = (c.get('qty') or 0) * (item_row.qty or 1) * (1 + (c.get('waste_pct') or 0)/100)
        se.append('items', {
            'item_code': c['component_item'],
            's_warehouse': item_row.warehouse or parent_doc.set_warehouse,
            'qty': qty,
            'uom': c.get('uom')
        })
    se.insert(ignore_permissions=True)
    se.submit()

def _work_order(item_row, recipe_name, parent_doc):
    wo = frappe.new_doc('Work Order')
    wo.production_item = item_row.item_code
    wo.qty = item_row.qty or 1
    wo.company = parent_doc.company
    wo.wip_warehouse = item_row.warehouse or parent_doc.set_warehouse
    wo.insert(ignore_permissions=True)
