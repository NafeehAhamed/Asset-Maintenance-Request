import frappe
from frappe.model.document import Document

class AssetMaintenanceRequest(Document):

    def after_insert(self):
        if self.priority == "Urgent":
            supervisors = frappe.get_all("Has Role",
                filters={
                    "role":
                    "Maintenance Team Supervisor"
                },
                fields=["parent"]
            )
            email_list = []
            for supervisor in supervisors:
                user = frappe.get_doc("User",supervisor.parent)
                if user.email:
                    email_list.append(user.email)

        if email_list:
                frappe.sendmail(

                    recipients=email_list,

                    subject="Urgent Asset Maintenance Request",

                    message=f"""
                    <h3>Urgent Maintenance Request</h3>
                    
				    <p> Asset: <b>{self.asset_name}</b> </p>
                        
				    <p> Maintenance Type:<b>{self.maintenance_type}</b> </p>
                        
                    <p> Priority:<b>{self.priority}</b> </p>
                    
                    <p> Requested By:<b>{self.employee_name}</b> </p> """
                    
                )