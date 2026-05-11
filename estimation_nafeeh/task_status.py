import frappe
from frappe.utils import (get_datetime,now_datetime,time_diff_in_hours)

def update_maintenance_request(doc, method):
      if doc.status == "Completed":

        if doc.asset_maintenance_request:

            maintenance_doc = frappe.get_doc( "Asset Maintenance Request",doc.asset_maintenance_request)
            
            request_datetime = get_datetime( maintenance_doc.request_date)

            completed_datetime = now_datetime()

            hours = time_diff_in_hours(completed_datetime,request_datetime)

            maintenance_doc.resolution_time = round(hours,2)

            maintenance_doc.status = "In Review"

            maintenance_doc.save(
                ignore_permissions=True
            )