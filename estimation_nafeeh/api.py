import frappe

@frappe.whitelist()
def create_maintenance_task(docname):

    doc = frappe.get_doc( "Asset Maintenance Request",docname)

    task = frappe.new_doc("Task")

    task.subject = (
        f"{doc.asset_name}-"
        f"{doc.maintenance_type}-"
        f"{doc.name}"
    )

    task.priority = doc.priority

    task.exp_end_date = (doc.expected_completion_date)

    task.asset_maintenance_request = doc.name

    task.insert(ignore_permissions=True)

    doc.task = task.name

    doc.status = "In Progress"

    doc.save(ignore_permissions=True)

    return task.name